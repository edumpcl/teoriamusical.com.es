\version "2.24.0"
% «Los peces en el río», villancico popular (anónimo).
% Melodía tal como se canta, cotejada con la partitura de singing-bell.com (Mi menor, 4/4);
% bajo sencillo de tónica y dominante escrito para teoriamusical.com.es.
\header { tagline = ##f }

melodia = \relative c'' {
  \clef treble \key e \minor \numericTimeSignature \time 4/4
  \repeat volta 2 {
    g4 g8 g g4 fis8 e | fis8( e fis dis) b2 | a'4 a8 a a4 g8 fis | g8( fis g fis) e2 |
    g4 g8 g g4 fis8 e | fis8( e fis dis) b2 | a'4 a8 a a4 g8 fis | g8( fis g fis) e4 r8 e16 fis |
    g8 g g g g4 g8 g | a8 g a g fis fis r8 fis16 g | a8 g a g fis4 fis8 e | dis8 e fis g e e r4 |
    g4 g8 g g4 g8 g | a8 g a g fis4 r8 g | a8 g a g fis4 fis8 e | dis8 e fis g e2 |
  }
}

estrofaUno = \lyricmode {
  La vir -- gen se~es -- tá pei -- nan __ _ _ _ do
  en -- tre cor -- ti -- na~y cor -- ti __ _ _ _ na,
  los ca -- be -- llos son de o __ _ _ _ ro,
  sus pei -- nes de pla -- ta fi __ _ _ _ na.
  Pe -- ro mi -- ra có -- mo be -- ben los pe -- ces en el rí -- o,
  pe -- ro mi -- ra có -- mo be -- ben por ver a Dios na -- ci -- do.
  Be -- ben y be -- ben y vuel -- ven a be -- ber,
  los pe -- ces en el rí -- o por ver a Dios na -- cer.
}

estrofaDos = \lyricmode {
  La vir -- gen es -- tá la -- van __ _ _ _ do
  y ten -- dien -- do~en el ro -- me __ _ _ _ ro,
  los an -- ge -- li -- tos can -- tan __ _ _ _ do
  y~el ro -- me -- ro flo -- re -- ci __ _ _ _ do.
}

bajo = \relative c {
  \clef bass \key e \minor \numericTimeSignature \time 4/4
  \repeat volta 2 {
    e2 e | b2 b | b2 b | e2 e |
    e2 e | b2 b | b2 b | e2 e |
    e2 e | b2 b | b2 b | e2 e |
    e2 e | b2 b | b2 b | e2 e |
  }
}

\score {
  \new PianoStaff <<
    \new Staff = "one" { \new Voice = "mel" { \set melismaBusyProperties = #'() \melodia } }
    \new Lyrics \lyricsto "mel" \estrofaUno
    \new Lyrics \lyricsto "mel" \estrofaDos
    \new Staff = "two" \bajo
  >>
  \layout { }
  \midi { \tempo 4 = 104 }
}
