%% Extracto de una partitura de Mutopia para los mapas formales (tools/gen-formas-ly.py).
%% El engraver «rango» dibuja solo los compases desde..hasta (numeracion de la propia partitura) y fuerza un salto
%% de linea al empezar cada compas de «saltos». Todo lo demas (voces, claves, adornos, matices, ligaduras) es el .ly original.
%%
%% El final necesita dos pasadas. LilyPond decide donde acaba cada barra automatica (corcheas, semicorcheas) al llegar la nota
%% siguiente: si se deja de dibujar justo en la barra de compas, las del ultimo compas se pierden. Por eso:
%%   1.a pasada (fin = #f): se apunta el instante en que empieza el compas siguiente al fragmento (FIN-FRAGMENTO n/d);
%%   2.a pasada (fin = ese instante): se sigue dibujando hasta ese instante incluido, pero todo lo que nace en el se oculta
%%   (salvo la barra de compas) y los pentagramas terminan ahi (como \stopStaff).

%% se comparan solo las partes principales: una nota de adorno del compas siguiente (instante «fin» menos algo de adorno) es
%% del compas siguiente
#(define (principal m) (ly:make-moment (ly:moment-main m)))
#(define (mismo-instante? a b) (equal? (ly:moment-main a) (ly:moment-main b)))

%% desde-pos / hasta-pos: punto del compas (momento desde la barra) donde empieza / acaba el fragmento, o #f (compas entero)
#(define (rango-engraver desde desde-pos hasta hasta-pos saltos fin)
   (lambda (context)
     (let ((ocultar #f))
       (make-engraver
        ((start-translation-timestep engraver)
         (let* ((bar (ly:context-property context 'currentBarNumber))
                (pos (ly:context-property context 'measurePosition))
                (ahora (ly:context-current-moment context))
                (empezado (or (> bar desde)
                              (and (= bar desde) (or (not desde-pos) (not (ly:moment<? (principal pos) desde-pos))))))
                (dentro (if fin
                            (and empezado (ly:moment<? (principal ahora) (principal fin)))
                            (and empezado
                                 (or (< bar hasta)
                                     (and (= bar hasta) (or (not hasta-pos) (ly:moment<? (principal pos) hasta-pos))))))))
           (set! ocultar (and fin (mismo-instante? ahora fin)))
           (if ocultar (set! dentro #t))
           (ly:context-set-property! context 'skipTypesetting (not dentro))
           (if (and (not fin) (equal? pos ZERO-MOMENT))
               (ly:message "COMPAS-ACTUAL ~a" bar))
           (if (and (not fin)
                    (if hasta-pos
                        (and (= bar hasta) (equal? (ly:moment-main pos) (ly:moment-main hasta-pos)))
                        (and (= bar (+ hasta 1)) (equal? pos ZERO-MOMENT))))
               (ly:message "FIN-FRAGMENTO ~a/~a" (ly:moment-main-numerator ahora) (ly:moment-main-denominator ahora)))
           ;; salto de linea al empezar los compases de «saltos» y en el instante final (asi la barra final se parte y solo se ve su
           ;; mitad de cierre: de «:|.|:», el «:|.»)
           (if (or ocultar (and dentro (equal? pos ZERO-MOMENT) (memv bar saltos)))
               (ly:broadcast (ly:context-event-source context)
                             (ly:make-stream-event (ly:make-event-class 'line-break-event)
                                                   (list (cons 'break-permission 'force)))))))
        (acknowledgers
         ((grob-interface engraver grob source-engraver)
          ;; la barra de compas final: solo su mitad de cierre. Una «:|.|:» (fin de una repeticion y principio de otra) se
          ;; partiria en dos y la «|:», que es de la seccion siguiente, se quedaria sola en un sistema vacio
          ;; (la parte de principio de linea, invisible)
          ;; el instante (en redondas, desde el principio de la obra) en cada cabeza de nota: el SVG lo lleva en data-t y asi el
          ;; cursor del audio sabe donde esta cada nota (tools/gen-formas-ly.py lo recoge en un JSON de posiciones)
          (if (eq? (grob::name grob) 'NoteHead)
              (ly:grob-set-property! grob 'output-attributes
                                     (list (cons 'data-t (format #f "~a/~a" (ly:moment-main-numerator (ly:context-current-moment context))
                                                                 (ly:moment-main-denominator (ly:context-current-moment context)))))))
          (if (and ocultar (memq (grob::name grob) '(BarLine SpanBar)))
              (ly:grob-set-property! grob 'break-visibility (vector #t #t #f)))
          ;; las barras AUTOMATICAS del ultimo compas nacen justo en este instante (al cerrarse): se quedan; una barra escrita
          ;; a mano ([ ]) que nace ahora es del compas siguiente: fuera
          (if (and ocultar
                   (not (memq (grob::name grob) '(BarLine SpanBar StaffSymbol)))
                   (not (and (eq? (grob::name grob) 'Beam)
                             (string-contains (format #f "~a" source-engraver) "Auto_beam_engraver"))))
              (if (and (defined? 'ocultar-transparente) ocultar-transparente)
                  (ly:grob-set-property! grob 'transparent #t)
                  (ly:grob-set-property! grob 'stencil #f)))))))))

%% en cada pentagrama: en el instante «fin», el pentagrama termina (como \stopStaff)
#(define (fin-pentagrama-engraver fin)
   (lambda (context)
     (make-engraver
      ((start-translation-timestep engraver)
       (if (and fin (mismo-instante? (ly:context-current-moment context) fin))
           (ly:broadcast (ly:context-event-source context)
                         (ly:make-stream-event (ly:make-event-class 'staff-span-event)
                                               (list (cons 'span-direction STOP)))))))))

%% Trozos de musica (inicio . largo), en tiempo de PARTITURA (momentos), en el orden en que SUENAN con las repeticiones desplegadas.
%% Sirve para llevar el cursor del audio (que toca las repeticiones) a la partitura (que las dibuja una vez).
%% Devuelve (lista-de-trozos . largo-en-la-partitura).
#(define (suma-trozos l) (fold (lambda (z s) (ly:moment-add s (cdr z))) ZERO-MOMENT l))
#(define (trozos-sonando m ini)
   (let ((nombre (ly:music-property m 'name)))
     (cond
      ((music-is-of-type? m 'volta-repeated-music)
       (let* ((n (ly:music-property m 'repeat-count))
              (cuerpo (ly:music-property m 'element))
              (alts (let ((a (ly:music-property m 'elements))) (if (list? a) a '())))
              (k (length alts))
              (rc (trozos-sonando cuerpo ini))
              (lb (cdr rc))
              (info (let loop ((as alts) (pos (ly:moment-add ini lb)) (acc '()))
                      (if (null? as)
                          (reverse acc)
                          (let ((r (trozos-sonando (car as) pos)))
                            (loop (cdr as) (ly:moment-add pos (cdr r)) (cons r acc))))))
              (suma (fold (lambda (r s) (ly:moment-add s (cdr r))) ZERO-MOMENT info)))
         (cons (append-map (lambda (p)
                             (append (car rc)
                                     (if (null? info) '() (car (list-ref info (max 0 (- k (- n p) 1)))))))
                           (iota n 1))
               (ly:moment-add lb suma))))
      ((music-is-of-type? m 'sequential-music)
       (let* ((es0 (ly:music-property m 'elements))
              (r (let loop ((es es0) (pos ini) (acc '()))
                   (if (null? es)
                       (cons acc (ly:moment-sub pos ini))
                       (let ((r (trozos-sonando (car es) pos)))
                         (loop (cdr es) (ly:moment-add pos (cdr r)) (append acc (car r))))))))
         ;; \tag #'daCapo { A B }: D.C. al Fine (el Fine al acabar A): después de B vuelve a sonar A
         (if (and (memq 'daCapo (ly:music-property m 'tags)) (pair? es0))
             (cons (append (car r) (car (trozos-sonando (car es0) ini))) (cdr r))
             r)))
      ((music-is-of-type? m 'simultaneous-music)
       (let ((rs (map (lambda (e) (trozos-sonando e ini)) (ly:music-property m 'elements))))
         (if (null? rs)
             (cons '() ZERO-MOMENT)
             (fold (lambda (r mejor) (if (ly:moment<? (suma-trozos (car mejor)) (suma-trozos (car r))) r mejor)) (car rs) (cdr rs)))))
      ;; la letra (\lyricsto) no suena: no cuenta para los trozos (si contara, su duración taparía la de la música)
      ((eq? nombre 'LyricCombineMusic) (cons '() ZERO-MOMENT))
      ((and (memq nombre '(ContextSpeccedMusic RelativeOctaveMusic TransposedMusic))
            (ly:music? (ly:music-property m 'element)))
       (trozos-sonando (ly:music-property m 'element) ini))
      (else
       (let ((l (ly:music-length m)))
         (cons (if (ly:moment<? ZERO-MOMENT l) (list (cons ini l)) '()) l))))))

logSeg = #(define-music-function (m) (ly:music?)
   (for-each (lambda (z)
               (ly:message "SEG ~a/~a ~a/~a"
                           (ly:moment-main-numerator (car z)) (ly:moment-main-denominator (car z))
                           (ly:moment-main-numerator (cdr z)) (ly:moment-main-denominator (cdr z))))
             (car (trozos-sonando m ZERO-MOMENT)))
   m)

\paper {
  indent = 0
  short-indent = 0
  tagline = ##f
  print-page-number = ##f
  oddHeaderMarkup = ##f
  evenHeaderMarkup = ##f
  oddFooterMarkup = ##f
  evenFooterMarkup = ##f
  bookTitleMarkup = ##f
  scoreTitleMarkup = ##f
  ragged-last = ##t
  ragged-bottom = ##t
}
