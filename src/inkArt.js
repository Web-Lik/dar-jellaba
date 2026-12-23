/* ============================================================================
   DAR JELLABA — DESSINS À L'ENCRE (SVG 2D, aucune image 3D, aucun WebGL)
   - PROOF_SVG  : planche d'atelier calée sur la photo djellaba-majorelle.jpg
                  (viewBox 0 0 800 1067, même cadrage que la photo).
   - LANDSCAPE_SVG : paysage de Fès (arche, médina, minaret, Atlas), tracé
                  à l'encre puis lavé de pigments (voir ink.js).
   Les ids de masque/filtre sont uniques à la page.
   ========================================================================== */

export const PROOF_VIEWBOX = { w: 800, h: 1067 };

export const PROOF_SVG = `
<defs>
  </defs>

  <!-- paper -->
  <rect width="800" height="1067" fill="#f4eee3"/>

  <!-- ================= WASHES ================= -->
  <g class="proof-washes">
    <path d="M 118 1067 L 118 392 C 118 190 240 44 410 34 C 580 44 700 190 700 392 L 704 1067 L 656 1067 L 652 400 C 652 220 550 96 410 88 C 270 96 168 220 168 400 L 168 1067 Z" fill="#c8963e" opacity="0.16"/>
    <path d="M 520 320 L 520 212 C 520 172 544 152 574 152 C 604 152 628 174 628 214 L 628 320 Z" fill="#3a332b" opacity="0.1"/>
    <path d="M 312 368 C 300 430 284 510 268 580 L 262 606 L 304 618 L 300 640 C 292 740 284 860 274 980 L 264 1067 L 520 1067 L 510 980 C 498 860 486 740 478 640 L 472 612 L 542 602 L 536 578 C 522 510 508 430 496 362 L 456 308 L 448 312 L 406 450 L 399 450 L 364 316 L 356 314 C 330 320 318 340 312 368 Z" fill="#2d5b9a" opacity="0.16"/>
    <path d="M 366 318 L 399 448 L 406 448 L 446 314 L 438 312 L 404 432 L 374 320 Z" fill="#c8963e" opacity="0.4"/>
    <path d="M 362 316 C 348 272 352 208 372 176 C 388 150 424 142 446 158 C 468 174 466 228 458 268 C 454 290 458 304 466 316 Z" fill="#3a2c22" opacity="0.14"/>
    <ellipse cx="470" cy="1030" rx="70" ry="40" fill="#1b1814" opacity="0.07"/>
    <rect x="118" y="770" width="550" height="4" fill="#c8963e" opacity="0.2"/>
  </g>

  <!-- ================= BACKGROUND (arch, niche, floor) ================= -->
  <g class="proof-bg" fill="none" stroke="#5a5147" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 118 1067 L 118 392 C 118 190 240 44 410 34 C 580 44 700 190 700 392 L 704 1067"/>
    <path d="M 168 1067 L 168 400 C 168 220 270 96 410 88 C 550 96 652 220 652 400 L 656 1067"/>
    <path d="M 520 320 L 520 212 C 520 172 544 152 574 152 C 604 152 628 174 628 214 L 628 320"/>
    <path d="M 534 320 L 534 216 C 534 186 552 168 574 168 C 596 168 614 186 614 216 L 614 320" stroke-width="1.1"/>
    <path d="M 520 320 L 628 320"/>
    <path d="M 118 770 L 168 770"/>
    <path d="M 628 770 L 800 770"/>
    <path d="M 168 834 L 248 834 M 560 834 L 800 834"/>
    <path d="M 168 906 L 240 906 M 590 906 L 800 906"/>
    <path d="M 168 978 L 226 978 M 610 978 L 800 978"/>
    <path d="M 206 770 L 198 1067 M 600 834 L 604 1067 M 640 770 L 648 1067 M 700 300 L 704 1067 M 730 262 L 734 1067"/>
    <g stroke-width="1">
      <path d="M 124 560 l 36 -20 M 124 600 l 36 -20 M 124 640 l 36 -20 M 124 720 l 36 -20 M 124 760 l 36 -20 M 124 840 l 36 -20 M 124 880 l 36 -20 M 124 960 l 36 -20"/>
      <path d="M 660 540 l 36 22 M 660 580 l 36 22 M 660 620 l 36 22 M 660 700 l 30 18"/>
      <path d="M 744 340 l 48 -22 M 744 392 l 48 -22 M 744 444 l 48 -22 M 744 496 l 48 -22 M 744 548 l 48 -22 M 744 600 l 48 -22 M 744 652 l 48 -22 M 744 704 l 48 -22 M 744 756 l 48 -22 M 744 808 l 48 -22 M 744 860 l 48 -22 M 744 912 l 48 -22 M 744 964 l 48 -22"/>
      <path d="M 190 840 l 24 -14 M 190 890 l 24 -14 M 190 940 l 20 -12 M 190 1010 l 22 -12 M 230 850 l 16 -10"/>
      <path d="M 660 800 l 30 -16 M 660 880 l 30 -16 M 660 960 l 30 -16"/>
    </g>
    <path d="M 118 400 L 168 400 M 652 400 L 704 400" stroke-width="1.1"/>
    <path d="M 118 440 L 168 440 M 652 440 L 704 440" stroke-width="1.1"/>
  </g>

  <!-- ================= FIGURE — ink contour ================= -->
  <g class="proof-figure" fill="none" stroke="#1b1814" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
    <!-- hair + face -->
    <path d="M 362 316 C 348 272 352 208 372 176 C 388 150 424 142 446 158 C 468 174 466 228 458 268 C 454 290 458 304 466 316"/>
    <path d="M 368 300 C 360 250 368 200 386 172" stroke-width="1.2"/>
    <path d="M 452 300 C 458 250 452 200 438 172" stroke-width="1.2"/>
    <path d="M 378 200 C 384 166 416 158 432 176" stroke-width="1.2"/>
    <path d="M 380 206 C 378 238 384 260 394 273 C 400 281 408 281 414 272 C 424 258 426 232 424 204"/>
    <path d="M 378 230 C 372 232 372 244 379 246" stroke-width="1.4"/>
    <path d="M 426 228 C 432 230 432 242 425 244" stroke-width="1.4"/>
    <path d="M 386 222 C 391 218 397 218 401 221" stroke-width="1.5"/>
    <path d="M 409 220 C 413 217 419 218 423 222" stroke-width="1.5"/>
    <path d="M 388 230 C 392 227 397 227 401 230" stroke-width="1.5"/>
    <path d="M 410 229 C 414 226 419 226 422 229" stroke-width="1.5"/>
    <circle cx="395" cy="231" r="1.6" fill="#1b1814" stroke="none"/>
    <circle cx="416" cy="230" r="1.6" fill="#1b1814" stroke="none"/>
    <path d="M 402 232 C 401 241 399 246 402 248 C 405 250 408 249 410 247" stroke-width="1.3"/>
    <path d="M 393 259 C 398 255 405 255 411 258 C 406 264 398 264 393 259" stroke-width="1.4"/>
    <path d="M 397 262 C 400 265 405 265 408 262" stroke-width="1.1"/>
    <path d="M 392 274 L 391 302" stroke-width="1.6"/>
    <path d="M 412 274 L 413 300" stroke-width="1.6"/>

    <!-- shoulders, sleeves, cuffs -->
    <path d="M 356 314 C 330 320 318 340 312 368"/>
    <path d="M 456 308 C 480 316 490 336 496 362"/>
    <path d="M 312 368 C 300 430 284 510 268 580 L 262 606"/>
    <path d="M 344 430 C 330 490 316 548 304 594"/>
    <path d="M 262 592 L 306 606"/>
    <path d="M 262 608 L 306 620"/>
    <path d="M 496 362 C 508 430 522 510 536 578 L 542 602"/>
    <path d="M 468 430 C 480 492 488 548 476 590"/>
    <path d="M 476 588 L 540 582"/>
    <path d="M 474 604 L 540 598"/>

    <!-- hands -->
    <path d="M 264 610 C 256 636 250 662 252 686 C 256 702 276 704 284 688 C 290 668 292 644 298 620"/>
    <path d="M 262 668 C 260 684 264 694 270 696" stroke-width="1.2"/>
    <path d="M 272 664 C 272 682 276 692 282 694" stroke-width="1.2"/>
    <path d="M 474 612 C 468 640 466 664 472 688 C 478 702 498 700 504 682 C 510 660 508 634 510 616"/>
    <path d="M 486 670 C 486 686 490 696 496 698" stroke-width="1.2"/>
    <path d="M 496 666 C 498 684 502 694 504 680" stroke-width="1.2"/>

    <!-- dress sides + folds -->
    <path d="M 300 640 C 292 740 284 860 274 980 C 270 1020 266 1050 264 1067"/>
    <path d="M 478 640 C 486 740 498 860 510 980 C 514 1020 518 1050 520 1067"/>
    <path d="M 322 700 C 314 800 304 920 296 1040" stroke-width="1" opacity="0.7"/>
    <path d="M 342 670 C 336 780 330 900 324 1030" stroke-width="1" opacity="0.7"/>
    <path d="M 438 650 C 446 780 454 900 462 1030" stroke-width="1" opacity="0.7"/>
    <path d="M 460 690 C 472 800 484 920 496 1040" stroke-width="1" opacity="0.7"/>
  </g>

  <!-- ================= EMBROIDERY, CUFFS, BELT (ink + gold) ================= -->
  <g class="proof-detail" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- neckline V borders -->
    <path d="M 356 314 L 396 462" stroke="#1b1814" stroke-width="2"/>
    <path d="M 456 308 L 408 462" stroke="#1b1814" stroke-width="2"/>
    <path d="M 364 316 L 399 450" stroke="#b88a3f" stroke-width="2.6"/>
    <path d="M 448 312 L 406 450" stroke="#b88a3f" stroke-width="2.6"/>
    <path d="M 373 318 L 402 436" stroke="#b88a3f" stroke-width="1.2"/>
    <path d="M 439 315 L 404 436" stroke="#b88a3f" stroke-width="1.2"/>
    <path d="M 402 322 L 402 448" stroke="#1b1814" stroke-width="1.2"/>

    <!-- centre column motifs -->
    <path d="M 402 336 L 410 344 L 402 352 L 394 344 Z" stroke="#1b1814" stroke-width="1.2"/>
    <path d="M 402 362 L 408 369 L 402 376 L 396 369 Z" stroke="#1b1814" stroke-width="1.2"/>
    <path d="M 402 386 L 407 392 L 402 398 L 397 392 Z" stroke="#1b1814" stroke-width="1.2"/>
    <path d="M 402 408 L 406 413 L 402 418 L 398 413 Z" stroke="#1b1814" stroke-width="1.2"/>
    <path d="M 402 428 L 405 432 L 402 436 L 399 432 Z" stroke="#b88a3f" stroke-width="1.4"/>

    <!-- side leaves -->
    <g stroke="#1b1814" stroke-width="1.2">
      <path d="M 372 342 C 380 334 389 340 387 350 C 385 360 374 360 372 350"/>
      <path d="M 374 374 C 380 367 388 372 386 381 C 384 390 375 390 374 381"/>
      <path d="M 378 406 C 383 400 389 404 388 411 C 387 418 379 418 378 411"/>
      <path d="M 432 338 C 424 330 415 336 417 346 C 419 356 430 356 432 346"/>
      <path d="M 430 372 C 424 365 416 370 418 379 C 420 388 429 388 430 379"/>
      <path d="M 426 404 C 421 398 415 402 416 409 C 417 416 425 416 426 409"/>
      <path d="M 366 334 C 372 328 378 328 383 332"/>
      <path d="M 438 330 C 432 324 426 324 421 328"/>
    </g>
    <g fill="#b88a3f" stroke="none">
      <circle cx="390" cy="330" r="2.1"/><circle cx="414" cy="327" r="2.1"/>
      <circle cx="391" cy="360" r="2.1"/><circle cx="412" cy="358" r="2.1"/>
      <circle cx="392" cy="392" r="2.1"/><circle cx="410" cy="390" r="2.1"/>
      <circle cx="394" cy="422" r="2.1"/><circle cx="408" cy="420" r="2.1"/>
      <circle cx="366" cy="392" r="1.8"/><circle cx="438" cy="388" r="1.8"/>
    </g>

    <!-- cuff left -->
    <path d="M 264 596 L 266 610 M 272 598 L 274 612 M 280 600 L 282 614 M 288 602 L 290 616 M 296 604 L 298 618 M 304 606 L 305 620" stroke="#b88a3f" stroke-width="1.3"/>
    <path d="M 268 604 l 6 6 l 6 -6 l 6 6 l 6 -6 l 6 6 l 5 -5" stroke="#1b1814" stroke-width="1"/>
    <!-- cuff right -->
    <path d="M 478 594 L 477 608 M 488 592 L 487 606 M 498 590 L 497 604 M 508 589 L 507 603 M 518 587 L 517 601 M 528 586 L 527 600 M 538 584 L 537 598" stroke="#b88a3f" stroke-width="1.3"/>
    <path d="M 480 602 l 6 6 l 6 -7 l 6 6 l 6 -7 l 6 6 l 6 -6 l 6 5 l 6 -6 l 5 4" stroke="#1b1814" stroke-width="1"/>

    <!-- belt -->
    <path d="M 352 468 C 380 474 420 476 448 470" stroke="#1b1814" stroke-width="1.8"/>
    <path d="M 354 480 C 382 486 420 488 446 482" stroke="#1b1814" stroke-width="1.8"/>
    <path d="M 355 474 C 382 480 420 482 447 476" stroke="#b88a3f" stroke-width="1.2"/>
    <path d="M 398 478 C 386 466 378 478 395 484" stroke="#1b1814" stroke-width="1.8"/>
    <path d="M 398 478 C 412 466 420 478 401 484" stroke="#1b1814" stroke-width="1.8"/>
    <path d="M 396 486 C 392 510 390 534 388 552" stroke="#1b1814" stroke-width="1.6"/>
    <path d="M 404 486 C 408 512 410 540 414 560" stroke="#1b1814" stroke-width="1.6"/>
    <path d="M 382 556 l -2 14 M 386 556 l 0 16 M 390 556 l 2 14 M 410 564 l -2 14 M 414 564 l 0 16 M 418 564 l 2 14" stroke="#b88a3f" stroke-width="1.3"/>
  </g>

  <!-- ================= SFIFA BRAID + AAKAD BUTTONS ================= -->
  <g class="proof-sfifa" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 394 466 C 380 560 362 700 354 840 C 350 930 346 1000 344 1067" stroke="#b88a3f" stroke-width="3.4"/>
    <path d="M 408 468 C 394 560 376 700 368 840 C 364 930 360 1000 359 1067" stroke="#b88a3f" stroke-width="3.4"/>
    <path d="M 401 468 C 387 560 369 700 361 840 C 357 930 353 1000 352 1067" stroke="#1b1814" stroke-width="4.6" stroke-dasharray="2 6"/>
    <path d="M 400 468 C 386 560 368 700 360 840 C 356 930 352 1000 351 1067" stroke="#e0b56a" stroke-width="1.8" stroke-dasharray="2 10" stroke-dashoffset="2"/>

    <!-- buttons -->
    <g stroke="#1b1814" stroke-width="2">
      <circle cx="368" cy="636" r="10"/><circle cx="368" cy="636" r="5" stroke="#b88a3f" stroke-width="1.6"/>
      <path d="M 358 636 L 378 636 M 368 626 L 368 646" stroke-width="1.1"/>
      <circle cx="361" cy="709" r="10"/><circle cx="361" cy="709" r="5" stroke="#b88a3f" stroke-width="1.6"/>
      <path d="M 351 709 L 371 709 M 361 699 L 361 719" stroke-width="1.1"/>
      <circle cx="357" cy="763" r="10"/><circle cx="357" cy="763" r="5" stroke="#b88a3f" stroke-width="1.6"/>
      <path d="M 347 763 L 367 763 M 357 753 L 357 773" stroke-width="1.1"/>
      <circle cx="353" cy="816" r="10"/><circle cx="353" cy="816" r="5" stroke="#b88a3f" stroke-width="1.6"/>
      <path d="M 343 816 L 363 816 M 353 806 L 353 826" stroke-width="1.1"/>
    </g>
  </g>
`;

export const LANDSCAPE_SVG = `
<svg class="landscape-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dessin à l'encre : arche marocaine, toits de la médina, minaret et montagnes de l'Atlas">
  <defs>
    <linearGradient id="skyWash" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6efe3"/>
      <stop offset="1" stop-color="#efe6d6"/>
    </linearGradient>
    <radialGradient id="sunWash" cx="0.42" cy="0.4" r="0.7">
      <stop offset="0" stop-color="#e9c27c" stop-opacity="0.9"/>
      <stop offset="0.7" stop-color="#e3b86a" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#e3b86a" stop-opacity="0.15"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="780" fill="url(#skyWash)"/>

  <!-- ============ WASH LAYER ============ -->
  <g class="wash">
    <circle class="w" data-o="0.9" cx="966" cy="136" r="62" fill="url(#sunWash)"/ style="--o:0.9">
    <path class="w" data-o="0.17" fill="#5c7189" d="M-20 452 C 60 420 110 372 170 386 C 210 350 250 322 300 340 C 340 306 380 288 424 318 C 470 296 505 286 548 312 C 590 300 630 316 668 344 C 720 334 762 356 800 388 C 840 376 884 394 920 430 L 920 560 L -20 560 Z"/ style="--o:0.17">
    <path class="w" data-o="0.22" fill="#c47e55" d="M-20 524 C 60 494 130 476 190 490 C 250 464 310 468 360 492 C 420 476 470 486 520 506 C 580 494 640 506 690 526 C 760 516 840 536 920 566 L 920 664 L -20 664 Z"/ style="--o:0.22">
    <path class="w" data-o="0.12" fill="#c99262" d="M 262 566 L 696 534 L 696 664 L 262 664 Z"/ style="--o:0.12">
    <ellipse class="w" data-o="0.5" cx="850" cy="512" rx="60" ry="34" fill="#6f7d4f"/ style="--o:0.5">
    <ellipse class="w" data-o="0.42" cx="296" cy="572" rx="44" ry="26" fill="#6f7d4f"/ style="--o:0.42">
    <path class="w" data-o="0.24" fill="#c4875c" d="M 908 780 L 908 462 L 974 462 L 974 780 Z"/ style="--o:0.24">
    <path class="w" data-o="0.22" fill="#b9714a" d="M 1126 780 L 1126 462 L 1200 462 L 1200 780 Z"/ style="--o:0.22">
    <path class="w" data-o="0.26" fill="#c4875c" d="M 908 462 C 916 312 966 196 1050 164 C 1134 196 1184 312 1192 462 L 1170 462 C 1164 326 1126 226 1050 196 C 974 226 936 326 930 462 Z"/ style="--o:0.26">
    <circle class="w" data-o="0.55" cx="1050" cy="304" r="46" fill="#e4b96c"/ style="--o:0.55">
  </g>

  <!-- ============ INK LINE LAYER ============ -->
  <g class="ink" fill="none" stroke="#1b1814" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <!-- sun + rays -->
    <g>
      <circle class="l" pathLength="1" cx="966" cy="136" r="60"/>
      <path class="l" pathLength="1" d="M 966 52 L 966 64"/>
      <path class="l" pathLength="1" d="M 966 208 L 966 220"/>
      <path class="l" pathLength="1" d="M 882 136 L 894 136"/>
      <path class="l" pathLength="1" d="M 1038 136 L 1050 136"/>
      <path class="l" pathLength="1" d="M 906 76 L 915 85"/>
      <path class="l" pathLength="1" d="M 1026 196 L 1017 187"/>
      <path class="l" pathLength="1" d="M 1026 76 L 1017 85"/>
      <path class="l" pathLength="1" d="M 906 196 L 915 187"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 900 120 C 916 82 944 70 966 68"/>
    </g>

    <!-- birds -->
    <g stroke-width="1.6">
      <path class="l" pathLength="1" d="M 676 122 q 9 -10 18 0 q 9 -10 18 0"/>
      <path class="l" pathLength="1" d="M 726 100 q 7 -8 14 0 q 7 -8 14 0"/>
      <path class="l" pathLength="1" d="M 768 126 q 6 -6 11 0 q 6 -6 11 0"/>
    </g>

    <!-- far Atlas ridge -->
    <g>
      <path class="l" pathLength="1" d="M -20 452 C 60 420 110 372 170 386 C 210 350 250 322 300 340 C 340 306 380 288 424 318 C 470 296 505 286 548 312 C 590 300 630 316 668 344 C 720 334 762 356 800 388 C 840 376 884 394 920 430"/>
      <g stroke-width="1" opacity="0.75">
        <path class="l" pathLength="1" d="M 300 342 l -14 26"/>
        <path class="l" pathLength="1" d="M 318 334 l -16 34"/>
        <path class="l" pathLength="1" d="M 338 320 l -16 36"/>
        <path class="l" pathLength="1" d="M 360 310 l -15 32"/>
        <path class="l" pathLength="1" d="M 382 300 l -14 30"/>
        <path class="l" pathLength="1" d="M 406 304 l -14 28"/>
        <path class="l" pathLength="1" d="M 430 318 l -12 26"/>
        <path class="l" pathLength="1" d="M 452 312 l -12 26"/>
        <path class="l" pathLength="1" d="M 500 300 l -12 26"/>
        <path class="l" pathLength="1" d="M 530 302 l -12 28"/>
        <path class="l" pathLength="1" d="M 566 312 l -12 28"/>
        <path class="l" pathLength="1" d="M 600 318 l -12 28"/>
        <path class="l" pathLength="1" d="M 650 334 l -12 28"/>
        <path class="l" pathLength="1" d="M 170 388 l -10 20"/>
        <path class="l" pathLength="1" d="M 196 374 l -12 26"/>
        <path class="l" pathLength="1" d="M 766 364 l -12 26"/>
        <path class="l" pathLength="1" d="M 820 388 l -12 24"/>
      </g>
    </g>

    <!-- near hills -->
    <g>
      <path class="l" pathLength="1" d="M -20 524 C 60 494 130 476 190 490 C 250 464 310 468 360 492 C 420 476 470 486 520 506 C 580 494 640 506 690 526 C 760 516 840 536 920 566"/>
      <g stroke-width="1" opacity="0.7">
        <path class="l" pathLength="1" d="M 190 492 l -8 22"/>
        <path class="l" pathLength="1" d="M 214 490 l -10 26"/>
        <path class="l" pathLength="1" d="M 242 478 l -10 26"/>
        <path class="l" pathLength="1" d="M 280 472 l -10 24"/>
        <path class="l" pathLength="1" d="M 322 478 l -10 22"/>
        <path class="l" pathLength="1" d="M 380 488 l -10 24"/>
        <path class="l" pathLength="1" d="M 420 482 l -10 24"/>
        <path class="l" pathLength="1" d="M 470 492 l -10 22"/>
        <path class="l" pathLength="1" d="M 540 502 l -10 24"/>
        <path class="l" pathLength="1" d="M 590 498 l -10 24"/>
        <path class="l" pathLength="1" d="M 650 514 l -10 24"/>
        <path class="l" pathLength="1" d="M 760 522 l -10 24"/>
      </g>
    </g>

    <!-- minaret -->
    <g>
      <path class="l" pathLength="1" d="M 690 664 L 690 384"/>
      <path class="l" pathLength="1" d="M 738 664 L 738 384"/>
      <path class="l" pathLength="1" d="M 678 384 L 678 352 L 750 352 L 750 384 Z"/>
      <path class="l" pathLength="1" d="M 684 352 C 690 326 738 326 744 352"/>
      <path class="l" pathLength="1" d="M 714 328 L 714 296"/>
      <circle class="l" pathLength="1" cx="714" cy="314" r="5"/>
      <path class="l" pathLength="1" d="M 704 410 L 724 410"/>
      <path class="l" pathLength="1" d="M 704 418 L 724 418"/>
      <path class="l" pathLength="1" d="M 704 452 L 724 452"/>
      <path class="l" pathLength="1" d="M 704 460 L 724 460"/>
      <path class="l" pathLength="1" d="M 704 566 L 724 566"/>
      <path class="l" pathLength="1" d="M 702 512 L 702 490 C 702 480 712 476 714 484 C 716 476 726 480 726 490 L 726 512 Z"/>
      <path class="l" pathLength="1" d="M 702 492 L 726 492"/>
      <path class="l" pathLength="1" d="M 686 360 L 686 376"/>
      <path class="l" pathLength="1" d="M 696 360 L 696 376"/>
      <path class="l" pathLength="1" d="M 708 360 L 708 376"/>
      <path class="l" pathLength="1" d="M 720 360 L 720 376"/>
      <path class="l" pathLength="1" d="M 732 360 L 732 376"/>
      <path class="l" pathLength="1" d="M 742 360 L 742 376"/>
    </g>

    <!-- medina houses + dome -->
    <g>
      <!-- house A -->
      <path class="l" pathLength="1" d="M 268 664 L 268 572 L 368 572 L 368 664"/>
      <path class="l" pathLength="1" d="M 268 572 L 268 560 L 280 560 L 280 572"/>
      <path class="l" pathLength="1" d="M 296 572 L 296 560 L 308 560 L 308 572"/>
      <path class="l" pathLength="1" d="M 324 572 L 324 560 L 336 560 L 336 572"/>
      <path class="l" pathLength="1" d="M 352 572 L 352 560 L 364 560 L 364 572"/>
      <path class="l" pathLength="1" d="M 288 620 L 288 596 C 288 586 300 586 300 596 L 300 620 Z"/>
      <path class="l" pathLength="1" d="M 328 620 L 328 596 C 328 586 340 586 340 596 L 340 620 Z"/>
      <!-- house B -->
      <path class="l" pathLength="1" d="M 368 664 L 368 544 L 462 544 L 462 664"/>
      <path class="l" pathLength="1" d="M 368 544 L 368 532 L 382 532 L 382 544"/>
      <path class="l" pathLength="1" d="M 398 544 L 398 532 L 412 532 L 412 544"/>
      <path class="l" pathLength="1" d="M 428 544 L 428 532 L 442 532 L 442 544"/>
      <path class="l" pathLength="1" d="M 384 586 L 384 566 C 384 557 394 557 394 566 L 394 586 Z"/>
      <path class="l" pathLength="1" d="M 408 586 L 408 566 C 408 557 418 557 418 566 L 418 586 Z"/>
      <path class="l" pathLength="1" d="M 432 586 L 432 566 C 432 557 442 557 442 566 L 442 586 Z"/>
      <!-- dome house -->
      <path class="l" pathLength="1" d="M 462 664 L 462 556 L 470 556"/>
      <path class="l" pathLength="1" d="M 548 556 L 556 556 L 556 664 L 462 664"/>
      <path class="l" pathLength="1" d="M 470 556 C 470 516 488 498 510 498 C 532 498 550 516 550 556"/>
      <path class="l" pathLength="1" d="M 510 498 L 510 482"/>
      <circle class="l" pathLength="1" cx="510" cy="478" r="4"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 480 552 C 482 524 494 508 510 504"/>
      <path class="l" pathLength="1" d="M 482 608 L 482 588 C 482 578 494 578 494 588 L 494 608 Z"/>
      <path class="l" pathLength="1" d="M 520 608 L 520 588 C 520 578 532 578 532 588 L 532 608 Z"/>
      <!-- house C -->
      <path class="l" pathLength="1" d="M 556 664 L 556 566 L 686 566 L 686 664"/>
      <path class="l" pathLength="1" d="M 572 566 L 572 554 L 586 554 L 586 566"/>
      <path class="l" pathLength="1" d="M 604 566 L 604 554 L 618 554 L 618 566"/>
      <path class="l" pathLength="1" d="M 636 566 L 636 554 L 650 554 L 650 566"/>
      <path class="l" pathLength="1" d="M 578 616 L 578 596 C 578 587 590 587 590 596 L 590 616 Z"/>
      <path class="l" pathLength="1" d="M 630 616 L 630 596 C 630 587 642 587 642 596 L 642 616 Z"/>
      <!-- rooftop low wall + lines -->
      <path class="l" pathLength="1" d="M 240 664 L 930 664"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 244 676 L 322 676"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 344 680 L 442 680"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 470 676 L 588 676"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 618 680 L 720 680"/>
    </g>

    <!-- palms -->
    <g>
      <path class="l" pathLength="1" d="M 836 668 C 834 620 842 560 850 502"/>
      <path class="l" pathLength="1" d="M 846 668 C 844 620 852 560 858 506"/>
      <path class="l" pathLength="1" d="M 852 502 C 826 470 790 464 762 478"/>
      <path class="l" pathLength="1" d="M 854 500 C 838 458 800 440 774 446"/>
      <path class="l" pathLength="1" d="M 856 498 C 852 454 856 428 878 410"/>
      <path class="l" pathLength="1" d="M 856 498 C 872 448 902 424 926 424"/>
      <path class="l" pathLength="1" d="M 858 502 C 890 480 924 482 942 498"/>
      <path class="l" pathLength="1" d="M 856 504 C 888 510 912 526 922 542"/>
      <path class="l" stroke-width="1" pathLength="1" d="M 770 474 l -12 8 M 780 462 l -12 8 M 792 452 l -10 10 M 806 444 l -10 10 M 822 440 l -8 12 M 884 424 l -4 14 M 900 428 l -4 14 M 916 418 l -4 14 M 930 436 l 2 14 M 936 458 l 2 14 M 932 480 l 4 14 M 918 524 l 6 12 M 898 512 l 6 12"/>
      <!-- small palm left -->
      <path class="l" pathLength="1" d="M 300 668 C 296 632 300 596 292 566"/>
      <path class="l" pathLength="1" d="M 308 668 C 304 632 308 596 300 568"/>
      <path class="l" pathLength="1" d="M 296 566 C 274 544 250 544 232 558"/>
      <path class="l" pathLength="1" d="M 296 566 C 280 532 256 522 238 528"/>
      <path class="l" pathLength="1" d="M 296 564 C 300 534 318 516 338 512"/>
      <path class="l" pathLength="1" d="M 298 568 C 320 554 344 556 358 570"/>
      <path class="l" stroke-width="1" pathLength="1" d="M 238 554 l -8 8 M 250 542 l -8 8 M 268 532 l -8 8 M 286 522 l -6 10 M 320 516 l 4 12 M 340 530 l 4 12 M 348 552 l 4 10"/>
    </g>

    <!-- foreground Moroccan keyhole arch -->
    <g>
      <path class="l" pathLength="1" d="M 930 780 L 930 456 C 936 326 974 226 1050 196 C 1126 226 1164 326 1170 456 L 1170 780"/>
      <path class="l" pathLength="1" d="M 908 780 L 908 462 C 916 312 966 196 1050 164 C 1134 196 1184 312 1192 462 L 1192 780"/>
      <path class="l" pathLength="1" d="M 930 462 L 974 462"/>
      <path class="l" pathLength="1" d="M 908 470 L 930 462"/>
      <path class="l" pathLength="1" d="M 1126 462 L 1170 462"/>
      <path class="l" pathLength="1" d="M 1170 462 L 1192 470"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 930 478 L 974 478"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 1126 478 L 1170 478"/>
      <!-- zellige hatch on piers -->
      <g stroke-width="0.9" opacity="0.75">
        <path class="l" pathLength="1" d="M 938 700 l 28 -28 M 938 724 l 28 -28 M 946 736 l 20 -20 M 938 640 l 28 -28 M 938 664 l 28 -28 M 944 676 l 22 -22"/>
        <path class="l" pathLength="1" d="M 1134 700 l 28 28 M 1134 724 l 28 28 M 1142 736 l 20 20 M 1134 640 l 28 28 M 1134 664 l 28 28 M 1140 676 l 22 22"/>
      </g>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 936 780 L 936 736 L 970 736 L 970 780"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 1132 780 L 1132 736 L 1166 736 L 1166 780"/>
      <!-- hanging lantern -->
      <path class="l" pathLength="1" d="M 1050 196 L 1050 250"/>
      <path class="l" pathLength="1" d="M 1030 256 L 1070 256 L 1070 270 L 1030 270 Z"/>
      <path class="l" pathLength="1" d="M 1034 270 L 1024 284 L 1034 326 L 1066 326 L 1076 284 L 1066 270"/>
      <path class="l" stroke-width="1.1" pathLength="1" d="M 1042 272 L 1040 324 M 1050 270 L 1050 326 M 1058 272 L 1060 324"/>
      <path class="l" pathLength="1" d="M 1038 326 L 1062 326 L 1050 342 Z"/>
      <path class="l" pathLength="1" d="M 1050 342 L 1050 354"/>
      <!-- chain links -->
      <path class="l" stroke-width="1" pathLength="1" d="M 1044 214 a 6 8 0 1 0 12 0 M 1044 230 a 6 8 0 1 0 12 0 M 1044 242 a 6 8 0 1 0 12 0"/>
    </g>

    <!-- foreground ground and low wall left -->
    <g>
      <path class="l" pathLength="1" d="M 0 668 L 240 668"/>
      <path class="l" stroke-width="1.2" pathLength="1" d="M 24 668 L 24 640 L 60 640 L 60 668"/>
      <path class="l" stroke-width="1.2" pathLength="1" d="M 76 668 L 76 620 L 120 620 L 120 668"/>
      <path class="l" stroke-width="1.2" pathLength="1" d="M 120 620 L 136 606 L 160 620"/>
      <path class="l" stroke-width="1.2" pathLength="1" d="M 96 646 L 96 632 C 96 626 104 626 104 632 L 104 646 Z"/>
      <path class="l" pathLength="1" d="M 0 700 L 908 700"/>
      <path class="l" stroke-width="1" opacity="0.7" pathLength="1" d="M 60 716 L 196 716 M 250 716 L 420 716 M 470 716 L 640 716 M 690 716 L 880 716"/>
      <path class="l" stroke-width="1" opacity="0.7" pathLength="1" d="M 0 736 L 320 736 M 380 736 L 760 736 M 820 736 L 900 736"/>
      <!-- grass tufts -->
      <path class="l" stroke-width="1.2" pathLength="1" d="M 200 664 l -8 -18 M 206 664 l 0 -22 M 212 664 l 8 -16"/>
      <path class="l" stroke-width="1.2" pathLength="1" d="M 880 664 l -7 -16 M 886 664 l 1 -20 M 892 664 l 8 -14"/>
    </g>
  </g>
</svg>
`;
