\version "2.24.0"
% «Hoy comamos y bebamos», Juan del Encina (Cancionero de Palacio).
% Transcrito de la edición de Francisco Asenjo Barbieri, «Cancionero musical de los siglos XV y XVI» (Madrid, 1890), n.º 357,
% págs. 529-530 (dominio público; copia de IMSLP). Valores reducidos a la mitad (semibreve = blanca, ¢3 = 3/2) y claves modernas.
% Los ♯ de las cadencias (tenor, c. 11 y 20) van encima de la nota, como en Barbieri (alteración del editor).
% Estribillo (c. 1-13, Fin), mudanza con repetición (c. 14-22) y D.C.: la vuelta se canta con la música del estribillo.
\header { tagline = ##f }

global = { \key c \major \time 3/2 }

tA = \relative c' {
  r2 e2 f2 | g1 g2~ | g2 e2 f2 | g1 g2~ | g2 f2 g2 | a1 a2 | g2 f1 |
  e1 e2~ | e2 e2 f2 | a1 g2 | f2 e1 | d1. | d1. \textEndMark "Fin"
}
tB = \relative c' {
  r2 f2 g2 | a1 a2 | g2 f1 | e1 e2~ | e2 e2 f2 | a1 g2 | f2 e1 | d1. | d1. \textEndMark "D.C."
}

aA = \relative c' {
  r2 a2 a2 | c1 c2 | g2 a1 | c1 c2~ | c2 a2 c2 | c1 c2 | c2 a1 |
  a1 a2~ | a2 a2 a2 | d2 c1 | a1 a2 | a1.~ | a1.
}
aB = \relative c' {
  r2 a2 c2 | c1 c2 | c2 a1 | a1 a2~ | a2 a2 a2 | d2 c1 | a1 a2 | a1.~ | a1.
}

nA = \relative c' {
  r2 cis2 d2 | e1 e2( | d2) c2 d2 | e1 e2~ | e2 d2 e2 | f1 f2 | e2 d1 |
  cis1 cis2~ | cis2 cis2 d2 | f1 e2 | d1 \once \set suggestAccidentals = ##t cis2 | d1.~ | d1.
}
nB = \relative c' {
  r2 d2 e2 | f1 f2 | e2 d1 | cis1 cis2~ | cis2 cis2 d2 | f1 e2 | d1 \once \set suggestAccidentals = ##t cis2 | d1.~ | d1.
}

bA = \relative c {
  r2 a2 d2 | c1 c2( | b2) a2 d2 | c1 c2~ | c2 d2 c2 | f1 f2 | c2 d1 |
  a1 a2~ | a2 a2 d2 | d2( f2) c2 | d2 a1 | d1.~ | d1.
}
bB = \relative c {
  r2 d2 c2 | f1 f2 | c2 d1 | a1 a2~ | a2 a2 d2 | d2( f2) c2 | d2 a1 | d1.~ | d1.
}

letraUno = \lyricmode {
  Hoy co -- ma -- mos y be -- ba -- mos
  y can -- te -- mos y hol -- gue -- mos
  que ma -- ña -- na~a -- yu -- na -- re -- mos.
  Por hon -- ra de Sant An -- true -- jo
  pa -- re -- mo -- nos hoy bien an -- chos;
}
letraDos = \lyricmode {
  que cos -- tum -- bre~es de con -- ce -- jo
  que to -- dos hoy nos har -- te -- mos
  que ma -- ña -- na~a -- yu -- na -- re -- mos.
  Em -- bu -- ta -- mos es -- tos pan -- chos,
  re -- cal -- que -- mos el pe -- lle -- jo;
}

% Partitura: como en Barbieri (estribillo, mudanza entre barras de repetición, D.C.)
\score {
  \new ChoirStaff <<
    \new Staff \with { instrumentName = "Tiple" } { \global \clef treble
      \new Voice = "tiple" { \tag #'daCapo { \tA \repeat volta 2 \tB } } }
    \new Lyrics \lyricsto "tiple" \letraUno
    \new Lyrics \lyricsto "tiple" \letraDos
    \new Staff \with { instrumentName = "Contralto" } { \global \clef treble \tag #'daCapo { \aA \repeat volta 2 \aB } }
    \new Staff \with { instrumentName = "Tenor" } { \global \clef "treble_8" \tag #'daCapo { \nA \repeat volta 2 \nB } }
    \new Staff \with { instrumentName = "Contrabajo" } { \global \clef bass \tag #'daCapo { \bA \repeat volta 2 \bB } }
  >>
  \layout { }
}

% Audio: estribillo, mudanza dos veces y vuelta (D.C. al Fin)
\score {
  \new ChoirStaff <<
    \new Staff { \global \tA \tB \tB \tA }
    \new Staff { \global \aA \aB \aB \aA }
    \new Staff { \global \nA \nB \nB \nA }
    \new Staff { \global \bA \bB \bB \bA }
  >>
  \midi { \tempo 2 = 132 }
}
