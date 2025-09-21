/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../node_modules/css-loader/dist/cjs.js!../node_modules/postcss-loader/dist/cjs.js!../node_modules/sass-loader/dist/cjs.js!./css/main.scss":
/*!*************************************************************************************************************************************************!*\
  !*** ../node_modules/css-loader/dist/cjs.js!../node_modules/postcss-loader/dist/cjs.js!../node_modules/sass-loader/dist/cjs.js!./css/main.scss ***!
  \*************************************************************************************************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "../node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/getUrl.js */ "../node_modules/css-loader/dist/runtime/getUrl.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);
// Imports



var ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ../assets/OpenAI.webp */ "./assets/OpenAI.webp"), __webpack_require__.b);
var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
___CSS_LOADER_EXPORT___.push([module.id, "@import url(https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap);"]);
___CSS_LOADER_EXPORT___.push([module.id, "@import url(https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css);"]);
var ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: "Poppins", sans-serif;
  color: #10213a;
  background: #ffffff;
  line-height: 1.6;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  border: none;
  font-family: inherit;
  background: none;
  cursor: pointer;
}

img {
  max-width: 100%;
  display: block;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

.container {
  max-width: 1060px;
  margin: 0 auto;
  padding: 0 24px;
}

.nav {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(16, 33, 58, 0.97);
  padding: 24px 0;
  transition: padding 0.2s ease;
}

.nav.nav--compact {
  padding: 12px 0;
  box-shadow: 0 6px 16px rgba(16, 33, 58, 0.25);
}

.nav.nav--compact .nav__brand {
  font-size: 1rem;
  letter-spacing: 0.8px;
}

.nav.nav--compact .nav__links li a {
  padding: 8px 14px;
  font-size: 0.92rem;
}

.nav__content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.nav__brand {
  font-weight: 600;
  font-size: 1.2rem;
  letter-spacing: 1px;
  color: #ffffff;
}

.nav__toggle {
  display: none;
  padding: 10px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
}

.nav__toggle:hover {
  background: rgba(255, 255, 255, 0.2);
}

.nav__toggle-line {
  width: 22px;
  height: 2px;
  background: #ffffff;
  display: block;
  margin: 4px 0;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.nav__toggle.is-open .nav__toggle-line:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.nav__toggle.is-open .nav__toggle-line:nth-child(2) {
  opacity: 0;
}

.nav__toggle.is-open .nav__toggle-line:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

.nav__links {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 0;
  position: relative;
  color: rgba(255, 255, 255, 0.85);
}

.nav__links li a {
  display: block;
  padding: 12px 18px;
  border-radius: 6px;
  font-weight: 500;
  font-size: 1.06rem;
}

.nav__links li a.is-active,
.nav__links li a:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
}

.nav__indicator {
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 60px;
  height: 3px;
  border-radius: 999px;
  background: #4f98de;
  opacity: 0;
  transition: width 0.25s ease, transform 0.25s ease, opacity 0.25s ease;
}

.hero {
  background: linear-gradient(135deg, #2368a2, #10213a);
  color: #ffffff;
  min-height: 50vh;
  display: flex;
  align-items: center;
  text-align: center;
  padding: 60px 0 50px;
}

.hero__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}

.hero__intro {
  text-transform: uppercase;
  letter-spacing: 3px;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.8);
}

.hero__title {
  margin: 0;
  font-size: clamp(2.2rem, 5vw, 3.3rem);
}

.hero__subtitle {
  margin: 0;
  max-width: 620px;
  color: rgba(255, 255, 255, 0.85);
}

.hero__buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.hero__scroll {
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  letter-spacing: 3px;
}

.hero__scroll-shape {
  width: 26px;
  height: 42px;
  border: 2px solid rgba(255, 255, 255, 0.7);
  border-radius: 14px;
  position: relative;
}

.hero__scroll-shape::after {
  content: "";
  width: 4px;
  height: 10px;
  border-radius: 4px;
  background: #ffffff;
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 1.6s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(8px);
  }
}
.btn {
  padding: 12px 24px;
  border-radius: 999px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1.2px;
}

.btn--solid {
  background: #2368a2;
  color: #ffffff;
}

.btn--solid:hover {
  background: #1e5889;
}

.btn--outline {
  border: 1px solid rgba(255, 255, 255, 0.6);
  color: #ffffff;
}

.btn--outline:hover {
  background: rgba(255, 255, 255, 0.12);
}

.section {
  padding: 90px 0;
}

.section--light {
  background: #f3f6fa;
}

.section--dark {
  background: #10213a;
  color: #f3f6fa;
}

.section--image {
  background: url(${___CSS_LOADER_URL_REPLACEMENT_0___}) center/cover fixed;
  color: #ffffff;
  text-align: center;
}

.section__header {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 48px;
}

.section__header h2 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 2.6rem);
}

.section__header p {
  margin: 0;
  color: #7a8ba3;
}

.section--dark .section__header p {
  color: rgba(243, 246, 250, 0.85);
}

.section__header--center {
  text-align: center;
  align-items: center;
}

.section--image__content {
  max-width: 620px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cards {
  display: grid;
  gap: 20px;
}

.cards--three {
  grid-template-columns: repeat(3, minmax(300px, 1fr));
}

.card {
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 12px 24px rgba(16, 33, 58, 0.08);
}

.card h3 {
  margin-top: 0;
  color: #2368a2;
}

.card__role {
  margin: 4px 0 16px 0;
  font-weight: 500;
  color: #7a8ba3;
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(240px, 1fr));
  gap: 24px;
}

.fav-card {
  background: #ffffff;
  border: none;
  border-radius: 18px;
  padding: 28px;
  text-align: left;
  box-shadow: 0 14px 24px rgba(16, 33, 58, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 8px;
  cursor: pointer;
}

.fav-card:hover,
.fav-card:focus-visible {
  transform: translateY(-4px);
  box-shadow: 0 18px 32px rgba(16, 33, 58, 0.14);
}

.fav-card__title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #2368a2;
}

.fav-card__subtitle {
  font-size: 0.95rem;
  color: #7a8ba3;
}

.carousel {
  display: flex;
  align-items: center;
  gap: 16px;
}

.carousel__viewport {
  overflow: hidden;
  flex: 1;
}

.carousel__track {
  display: flex;
  transition: transform 0.4s ease;
}

.carousel__slide {
  min-width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  overflow: hidden;
}

.carousel__slide img {
  width: 100%;
  height: 300px;
  -o-object-fit: cover;
     object-fit: cover;
}

.carousel__text {
  padding: 24px;
  color: rgba(243, 246, 250, 0.9);
}

.carousel__btn {
  margin-top: 16px;
  display: inline-flex;
}

.carousel__control {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.carousel__control:hover {
  background: rgba(255, 255, 255, 0.32);
}

.container--narrow {
  max-width: 780px;
}

.video {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 16px 32px rgba(16, 33, 58, 0.15);
}

.video video {
  width: 100%;
  display: block;
  background: #10213a;
}

.video--overlay {
  position: relative;
  border-radius: 0;
  box-shadow: none;
}

.video__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(16, 33, 58, 0.35) 0%, rgba(16, 33, 58, 0.65) 100%);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding: 64px 32px;
  text-align: center;
  color: #f3f6fa;
}

.video__content {
  max-width: 680px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.video__eyebrow {
  text-transform: uppercase;
  letter-spacing: 3px;
  font-size: 0.85rem;
  color: rgba(243, 246, 250, 0.8);
}

.video__title {
  margin: 0;
  font-size: clamp(2.2rem, 5vw, 3.2rem);
  color: #ffffff;
}

.video__subtitle {
  margin: 0;
  font-size: 1rem;
  color: rgba(243, 246, 250, 0.85);
}

.section--video {
  padding: 0;
}

.section--video .container {
  padding: 64px 24px 24px;
}

.video--full {
  height: 100vh;
  border-radius: 0;
  box-shadow: none;
}

.video--full .video__player {
  height: 100%;
  -o-object-fit: cover;
     object-fit: cover;
}

.contact {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  background: #ffffff;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 16px 32px rgba(16, 33, 58, 0.1);
}

.contact__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.contact__field span {
  font-weight: 500;
}

.contact__field input,
.contact__field textarea {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid rgba(35, 104, 162, 0.25);
  font-family: inherit;
  font-size: 1rem;
}

.contact__field input:focus,
.contact__field textarea:focus {
  border-color: #2368a2;
  outline: none;
  box-shadow: 0 0 0 3px rgba(35, 104, 162, 0.18);
}

.contact__field--wide {
  grid-column: span 2;
}

.contact__submit {
  grid-column: span 2;
  justify-self: flex-start;
}

.contact__extras {
  margin-top: 36px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.contact__extras h3 {
  margin-top: 0;
  color: #2368a2;
}

.social {
  list-style: none;
  display: flex;
  gap: 16px;
  margin: 12px 0 0;
  padding: 0;
}

.social a {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #2368a2;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.social a:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(35, 104, 162, 0.25);
}

.footer {
  background: #10213a;
  color: rgba(243, 246, 250, 0.85);
  text-align: center;
  padding: 24px 0;
}

.modal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease;
  z-index: 1200;
}

.modal.is-open {
  opacity: 1;
  visibility: visible;
}

.modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(16, 33, 58, 0.65);
}

.modal__body {
  position: relative;
  background: #ffffff;
  color: #10213a;
  border-radius: 16px;
  padding: 32px;
  max-width: 520px;
  width: 100%;
  box-shadow: 0 20px 40px rgba(16, 33, 58, 0.3);
}

.modal__body h2 {
  margin-top: 0;
  color: #2368a2;
}

.modal__close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(35, 104, 162, 0.2);
  color: #2368a2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.modal__close:hover {
  background: rgba(35, 104, 162, 0.3);
}

body.modal-open {
  overflow: hidden;
}

@media (max-width: 768px) {
  .nav__toggle {
    display: block;
  }

  .nav__links {
    position: absolute;
    top: 100%;
    right: 24px;
    flex-direction: column;
    align-items: stretch;
    background: rgba(16, 33, 58, 0.98);
    border-radius: 12px;
    padding: 12px 0;
    width: min(240px, 85vw);
    box-shadow: 0 12px 24px rgba(16, 33, 58, 0.35);
    transform: translateY(-12px);
    opacity: 0;
    pointer-events: none;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .nav__links.is-open {
    transform: translateY(10px);
    opacity: 1;
    pointer-events: auto;
  }

  .nav__indicator {
    display: none;
  }

  .carousel {
    flex-direction: column;
  }

  .carousel__control {
    order: -1;
  }

  .favorites-grid {
    grid-template-columns: repeat(2, minmax(220px, 1fr));
  }

  .section--video .container {
    padding: 48px 24px 18px;
  }

  .video--full {
    height: 70vh;
  }

  .video__overlay {
    padding: 48px 24px;
  }

  .cards--three {
    grid-template-columns: repeat(2, minmax(300px, 1fr));
  }

  .contact {
    grid-template-columns: 1fr;
  }

  .contact__field--wide {
    grid-column: span 1;
  }

  .contact__submit {
    grid-column: span 1;
  }
}
@media (max-width: 560px) {
  .hero {
    padding: 72px 0 56px;
  }

  .section {
    padding: 70px 0;
  }

  .favorites-grid {
    grid-template-columns: 1fr;
  }

  .section--video .container {
    padding: 40px 18px 16px;
  }

  .video--full {
    height: 60vh;
  }

  .video__overlay {
    padding: 32px 18px;
  }

  .video__title {
    font-size: clamp(1.8rem, 6vw, 2.4rem);
  }

  .cards--three {
    grid-template-columns: 1fr;
  }

  .contact__extras {
    grid-template-columns: 1fr;
  }
}`, "",{"version":3,"sources":["webpack://./css/main.scss"],"names":[],"mappings":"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","sourcesContent":["@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');\n@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');\n\n$blue-dark: #10213a;\n$blue-mid: #2368a2;\n$blue-light: #4f98de;\n$gray: #7a8ba3;\n$gray-light: #f3f6fa;\n$white: #ffffff;\n$max-width: 1060px;\n\n@mixin respond($size) {\n  @if $size == md {\n    @media (max-width: 768px) {\n      @content;\n    }\n  } @else if $size == sm {\n    @media (max-width: 560px) {\n      @content;\n    }\n  }\n}\n\n* {\n  box-sizing: border-box;\n}\n\nhtml {\n  scroll-behavior: smooth;\n}\n\nbody {\n  margin: 0;\n  font-family: 'Poppins', sans-serif;\n  color: $blue-dark;\n  background: $white;\n  line-height: 1.6;\n}\n\na {\n  color: inherit;\n  text-decoration: none;\n}\n\nbutton {\n  border: none;\n  font-family: inherit;\n  background: none;\n  cursor: pointer;\n}\n\nimg {\n  max-width: 100%;\n  display: block;\n}\n\n.sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n}\n\n.container {\n  max-width: $max-width;\n  margin: 0 auto;\n  padding: 0 24px;\n}\n\n// Navigation --------------------------------------------------\n\n.nav {\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n  background: rgba($blue-dark, 0.97);\n  padding: 24px 0;\n  transition: padding 0.2s ease;\n}\n\n.nav.nav--compact {\n  padding: 12px 0;\n  box-shadow: 0 6px 16px rgba($blue-dark, 0.25);\n}\n\n.nav.nav--compact .nav__brand {\n  font-size: 1rem;\n  letter-spacing: 0.8px;\n}\n\n.nav.nav--compact .nav__links li a {\n  padding: 8px 14px;\n  font-size: 0.92rem;\n}\n\n.nav__content {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 24px;\n}\n\n.nav__brand {\n  font-weight: 600;\n  font-size: 1.2rem;\n  letter-spacing: 1px;\n  color: $white;\n}\n\n.nav__toggle {\n  display: none;\n  padding: 10px;\n  border-radius: 6px;\n  background: rgba($white, 0.1);\n}\n\n.nav__toggle:hover {\n  background: rgba($white, 0.2);\n}\n\n.nav__toggle-line {\n  width: 22px;\n  height: 2px;\n  background: $white;\n  display: block;\n  margin: 4px 0;\n  transition: transform 0.3s ease, opacity 0.3s ease;\n}\n\n.nav__toggle.is-open .nav__toggle-line:nth-child(1) {\n  transform: translateY(6px) rotate(45deg);\n}\n\n.nav__toggle.is-open .nav__toggle-line:nth-child(2) {\n  opacity: 0;\n}\n\n.nav__toggle.is-open .nav__toggle-line:nth-child(3) {\n  transform: translateY(-6px) rotate(-45deg);\n}\n\n.nav__links {\n  list-style: none;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  padding: 0;\n  position: relative;\n  color: rgba($white, 0.85);\n}\n\n.nav__links li a {\n  display: block;\n  padding: 12px 18px;\n  border-radius: 6px;\n  font-weight: 500;\n  font-size: 1.06rem;\n}\n\n.nav__links li a.is-active,\n.nav__links li a:hover {\n  background: rgba($white, 0.12);\n  color: $white;\n}\n\n.nav__indicator {\n  position: absolute;\n  left: 0;\n  bottom: -4px;\n  width: 60px;\n  height: 3px;\n  border-radius: 999px;\n  background: $blue-light;\n  opacity: 0;\n  transition: width 0.25s ease, transform 0.25s ease, opacity 0.25s ease;\n}\n\n// Hero --------------------------------------------------------\n.hero {\n  background: linear-gradient(135deg, $blue-mid, $blue-dark);\n  color: $white;\n  min-height: 50vh;\n  display: flex;\n  align-items: center;\n  text-align: center;\n  padding: 60px 0 50px;\n}\n\n.hero__content {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 18px;\n}\n\n.hero__intro {\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  font-size: 0.8rem;\n  color: rgba($white, 0.8);\n}\n\n.hero__title {\n  margin: 0;\n  font-size: clamp(2.2rem, 5vw, 3.3rem);\n}\n\n.hero__subtitle {\n  margin: 0;\n  max-width: 620px;\n  color: rgba($white, 0.85);\n}\n\n.hero__buttons {\n  display: flex;\n  gap: 16px;\n  flex-wrap: wrap;\n  justify-content: center;\n}\n\n.hero__scroll {\n  margin-top: 28px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  font-size: 0.75rem;\n  letter-spacing: 3px;\n}\n\n.hero__scroll-shape {\n  width: 26px;\n  height: 42px;\n  border: 2px solid rgba($white, 0.7);\n  border-radius: 14px;\n  position: relative;\n}\n\n.hero__scroll-shape::after {\n  content: '';\n  width: 4px;\n  height: 10px;\n  border-radius: 4px;\n  background: $white;\n  position: absolute;\n  top: 8px;\n  left: 50%;\n  transform: translateX(-50%);\n  animation: bounce 1.6s infinite;\n}\n\n@keyframes bounce {\n  0%,\n  100% {\n    transform: translateY(0);\n  }\n\n  50% {\n    transform: translateY(8px);\n  }\n}\n\n// Buttons -----------------------------------------------------\n.btn {\n  padding: 12px 24px;\n  border-radius: 999px;\n  font-weight: 500;\n  text-transform: uppercase;\n  letter-spacing: 1.2px;\n}\n\n.btn--solid {\n  background: $blue-mid;\n  color: $white;\n}\n\n.btn--solid:hover {\n  background: darken($blue-mid, 6%);\n}\n\n.btn--outline {\n  border: 1px solid rgba($white, 0.6);\n  color: $white;\n}\n\n.btn--outline:hover {\n  background: rgba($white, 0.12);\n}\n\n// Section Layout ---------------------------------------------\n.section {\n  padding: 90px 0;\n}\n\n.section--light {\n  background: $gray-light;\n}\n\n.section--dark {\n  background: $blue-dark;\n  color: $gray-light;\n}\n\n// Background Feature Section ---------------------------------\n.section--image {\n  background: url('../assets/OpenAI.webp') center/cover fixed;\n  color: $white;\n  text-align: center;\n}\n\n.section__header {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-bottom: 48px;\n}\n\n.section__header h2 {\n  margin: 0;\n  font-size: clamp(2rem, 4vw, 2.6rem);\n}\n\n.section__header p {\n  margin: 0;\n  color: $gray;\n}\n\n.section--dark .section__header p {\n  color: rgba($gray-light, 0.85);\n}\n\n.section__header--center {\n  text-align: center;\n  align-items: center;\n}\n\n.section--image__content {\n  max-width: 620px;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n// Work Experience Cards --------------------------------------\n.cards {\n  display: grid;\n  gap: 20px;\n}\n\n.cards--three {\n  grid-template-columns: repeat(3, minmax(300px, 1fr));\n}\n\n.card {\n  background: $white;\n  border-radius: 16px;\n  padding: 24px;\n  box-shadow: 0 12px 24px rgba($blue-dark, 0.08);\n}\n\n.card h3 {\n  margin-top: 0;\n  color: $blue-mid;\n}\n\n.card__role {\n  margin: 4px 0 16px 0;\n  font-weight: 500;\n  color: $gray;\n}\n\n// Favourite Companies ----------------------------------------\n.favorites-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(240px, 1fr));\n  gap: 24px;\n}\n\n.fav-card {\n  background: $white;\n  border: none;\n  border-radius: 18px;\n  padding: 28px;\n  text-align: left;\n  box-shadow: 0 14px 24px rgba($blue-dark, 0.08);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  cursor: pointer;\n}\n\n.fav-card:hover,\n.fav-card:focus-visible {\n  transform: translateY(-4px);\n  box-shadow: 0 18px 32px rgba($blue-dark, 0.14);\n}\n\n.fav-card__title {\n  font-size: 1.2rem;\n  font-weight: 600;\n  color: $blue-mid;\n}\n\n.fav-card__subtitle {\n  font-size: 0.95rem;\n  color: $gray;\n}\n\n// Carousel ----------------------------------------------------\n.carousel {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n\n.carousel__viewport {\n  overflow: hidden;\n  flex: 1;\n}\n\n.carousel__track {\n  display: flex;\n  transition: transform 0.4s ease;\n}\n\n.carousel__slide {\n  min-width: 100%;\n  background: rgba($white, 0.1);\n  border-radius: 16px;\n  overflow: hidden;\n}\n\n.carousel__slide img {\n  width: 100%;\n  height: 300px;\n  object-fit: cover;\n}\n\n.carousel__text {\n  padding: 24px;\n  color: rgba($gray-light, 0.9);\n}\n\n.carousel__btn {\n  margin-top: 16px;\n  display: inline-flex;\n}\n\n.carousel__control {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: rgba($white, 0.2);\n  color: $white;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.carousel__control:hover {\n  background: rgba($white, 0.32);\n}\n\n// Video Section ----------------------------------------------\n.container--narrow {\n  max-width: 780px;\n}\n\n.video {\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 16px 32px rgba($blue-dark, 0.15);\n}\n\n.video video {\n  width: 100%;\n  display: block;\n  background: $blue-dark;\n}\n\n.video--overlay {\n  position: relative;\n  border-radius: 0;\n  box-shadow: none;\n}\n\n.video__overlay {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, rgba($blue-dark, 0.35) 0%, rgba($blue-dark, 0.65) 100%);\n  display: flex;\n  justify-content: center;\n  align-items: flex-end;\n  padding: 64px 32px;\n  text-align: center;\n  color: $gray-light;\n}\n\n.video__content {\n  max-width: 680px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n\n.video__eyebrow {\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  font-size: 0.85rem;\n  color: rgba($gray-light, 0.8);\n}\n\n.video__title {\n  margin: 0;\n  font-size: clamp(2.2rem, 5vw, 3.2rem);\n  color: $white;\n}\n\n.video__subtitle {\n  margin: 0;\n  font-size: 1rem;\n  color: rgba($gray-light, 0.85);\n}\n\n.section--video {\n  padding: 0;\n}\n\n.section--video .container {\n  padding: 64px 24px 24px;\n}\n\n.video--full {\n  height: 100vh;\n  border-radius: 0;\n  box-shadow: none;\n}\n\n.video--full .video__player {\n  height: 100%;\n  object-fit: cover;\n}\n\n// Contact -----------------------------------------------------\n.contact {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 20px;\n  background: $white;\n  padding: 32px;\n  border-radius: 16px;\n  box-shadow: 0 16px 32px rgba($blue-dark, 0.1);\n}\n\n.contact__field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.contact__field span {\n  font-weight: 500;\n}\n\n.contact__field input,\n.contact__field textarea {\n  padding: 12px;\n  border-radius: 10px;\n  border: 1px solid rgba($blue-mid, 0.25);\n  font-family: inherit;\n  font-size: 1rem;\n}\n\n.contact__field input:focus,\n.contact__field textarea:focus {\n  border-color: $blue-mid;\n  outline: none;\n  box-shadow: 0 0 0 3px rgba($blue-mid, 0.18);\n}\n\n.contact__field--wide {\n  grid-column: span 2;\n}\n\n.contact__submit {\n  grid-column: span 2;\n  justify-self: flex-start;\n}\n\n.contact__extras {\n  margin-top: 36px;\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 24px;\n}\n\n.contact__extras h3 {\n  margin-top: 0;\n  color: $blue-mid;\n}\n\n.social {\n  list-style: none;\n  display: flex;\n  gap: 16px;\n  margin: 12px 0 0;\n  padding: 0;\n}\n\n.social a {\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  background: $blue-mid;\n  color: $white;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.social a:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 12px 24px rgba($blue-mid, 0.25);\n}\n\n// Footer ------------------------------------------------------\n.footer {\n  background: $blue-dark;\n  color: rgba($gray-light, 0.85);\n  text-align: center;\n  padding: 24px 0;\n}\n\n// Modal -------------------------------------------------------\n.modal {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  opacity: 0;\n  visibility: hidden;\n  transition: opacity 0.2s ease;\n  z-index: 1200;\n}\n\n.modal.is-open {\n  opacity: 1;\n  visibility: visible;\n}\n\n.modal__backdrop {\n  position: absolute;\n  inset: 0;\n  background: rgba($blue-dark, 0.65);\n}\n\n.modal__body {\n  position: relative;\n  background: $white;\n  color: $blue-dark;\n  border-radius: 16px;\n  padding: 32px;\n  max-width: 520px;\n  width: 100%;\n  box-shadow: 0 20px 40px rgba($blue-dark, 0.3);\n}\n\n.modal__body h2 {\n  margin-top: 0;\n  color: $blue-mid;\n}\n\n.modal__close {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: rgba($blue-mid, 0.2);\n  color: $blue-mid;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.modal__close:hover {\n  background: rgba($blue-mid, 0.3);\n}\n\nbody.modal-open {\n  overflow: hidden;\n}\n\n@include respond(md) {\n  .nav__toggle {\n    display: block;\n  }\n\n  .nav__links {\n    position: absolute;\n    top: 100%;\n    right: 24px;\n    flex-direction: column;\n    align-items: stretch;\n    background: rgba($blue-dark, 0.98);\n    border-radius: 12px;\n    padding: 12px 0;\n    width: min(240px, 85vw);\n    box-shadow: 0 12px 24px rgba($blue-dark, 0.35);\n    transform: translateY(-12px);\n    opacity: 0;\n    pointer-events: none;\n    transition: transform 0.2s ease, opacity 0.2s ease;\n  }\n\n  .nav__links.is-open {\n    transform: translateY(10px);\n    opacity: 1;\n    pointer-events: auto;\n  }\n\n  .nav__indicator {\n    display: none;\n  }\n\n  .carousel {\n    flex-direction: column;\n  }\n\n  .carousel__control {\n    order: -1;\n  }\n\n  .favorites-grid {\n    grid-template-columns: repeat(2, minmax(220px, 1fr));\n  }\n\n  .section--video .container {\n    padding: 48px 24px 18px;\n  }\n\n  .video--full {\n    height: 70vh;\n  }\n\n  .video__overlay {\n    padding: 48px 24px;\n  }\n\n  .cards--three {\n    grid-template-columns: repeat(2, minmax(300px, 1fr));\n  }\n\n  .contact {\n    grid-template-columns: 1fr;\n  }\n\n  .contact__field--wide {\n    grid-column: span 1;\n  }\n\n  .contact__submit {\n    grid-column: span 1;\n  }\n}\n\n@include respond(sm) {\n  .hero {\n    padding: 72px 0 56px;\n  }\n\n  .section {\n    padding: 70px 0;\n  }\n\n  .favorites-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .section--video .container {\n    padding: 40px 18px 16px;\n  }\n\n  .video--full {\n    height: 60vh;\n  }\n\n  .video__overlay {\n    padding: 32px 18px;\n  }\n\n  .video__title {\n    font-size: clamp(1.8rem, 6vw, 2.4rem);\n  }\n\n  .cards--three {\n    grid-template-columns: 1fr;\n  }\n\n  .contact__extras {\n    grid-template-columns: 1fr;\n  }\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../node_modules/css-loader/dist/runtime/api.js":
/*!******************************************************!*\
  !*** ../node_modules/css-loader/dist/runtime/api.js ***!
  \******************************************************/
/***/ ((module) => {

"use strict";

/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/

module.exports = function (cssWithMappingToString) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";

      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }

      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }

      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }

      content += cssWithMappingToString(item);

      if (needLayer) {
        content += "}";
      }

      if (item[2]) {
        content += "}";
      }

      if (item[4]) {
        content += "}";
      }

      return content;
    }).join("");
  }; // import a list of modules into the list


  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }

    var alreadyImportedModules = {};

    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];

        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }

    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);

      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }

      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }

      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }

      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }

      list.push(item);
    }
  };

  return list;
};

/***/ }),

/***/ "../node_modules/css-loader/dist/runtime/getUrl.js":
/*!*********************************************************!*\
  !*** ../node_modules/css-loader/dist/runtime/getUrl.js ***!
  \*********************************************************/
/***/ ((module) => {

"use strict";


module.exports = function (url, options) {
  if (!options) {
    options = {};
  }

  if (!url) {
    return url;
  }

  url = String(url.__esModule ? url.default : url); // If url is already wrapped in quotes, remove them

  if (/^['"].*['"]$/.test(url)) {
    url = url.slice(1, -1);
  }

  if (options.hash) {
    url += options.hash;
  } // Should url be wrapped?
  // See https://drafts.csswg.org/css-values-3/#urls


  if (/["'() \t\n]|(%20)/.test(url) || options.needQuotes) {
    return "\"".concat(url.replace(/"/g, '\\"').replace(/\n/g, "\\n"), "\"");
  }

  return url;
};

/***/ }),

/***/ "../node_modules/css-loader/dist/runtime/sourceMaps.js":
/*!*************************************************************!*\
  !*** ../node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \*************************************************************/
/***/ ((module) => {

"use strict";


module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];

  if (!cssMapping) {
    return content;
  }

  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }

  return [content].join("\n");
};

/***/ }),

/***/ "../node_modules/html-loader/dist/runtime/getUrl.js":
/*!**********************************************************!*\
  !*** ../node_modules/html-loader/dist/runtime/getUrl.js ***!
  \**********************************************************/
/***/ ((module) => {

"use strict";


module.exports = function (url, options) {
  if (!options) {
    // eslint-disable-next-line no-param-reassign
    options = {};
  }

  if (!url) {
    return url;
  } // eslint-disable-next-line no-underscore-dangle, no-param-reassign


  url = String(url.__esModule ? url.default : url);

  if (options.hash) {
    // eslint-disable-next-line no-param-reassign
    url += options.hash;
  }

  if (options.maybeNeedQuotes && /[\t\n\f\r "'=<>`]/.test(url)) {
    return "\"".concat(url, "\"");
  }

  return url;
};

/***/ }),

/***/ "../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!*****************************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";


var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "../node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!*********************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \*********************************************************************/
/***/ ((module) => {

"use strict";


var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ }),

/***/ "../node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!***********************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \***********************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ }),

/***/ "../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!***********************************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \***********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";


/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ }),

/***/ "../node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!****************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \****************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ }),

/***/ "../node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!**********************************************************************!*\
  !*** ../node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";


/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }),

/***/ "./assets/Ausbeach.mp4":
/*!*****************************!*\
  !*** ./assets/Ausbeach.mp4 ***!
  \*****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "429b6595e0beb9fa4155.mp4";

/***/ }),

/***/ "./assets/Carnation.png":
/*!******************************!*\
  !*** ./assets/Carnation.png ***!
  \******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "c092b6575bdfb7ff2db8.png";

/***/ }),

/***/ "./assets/OpenAI.webp":
/*!****************************!*\
  !*** ./assets/OpenAI.webp ***!
  \****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "a3bb09853e9551589f65.webp";

/***/ }),

/***/ "./assets/Portfolio.png":
/*!******************************!*\
  !*** ./assets/Portfolio.png ***!
  \******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "c37a3ad1df5f4e9851c1.png";

/***/ }),

/***/ "./assets/Sushi.png":
/*!**************************!*\
  !*** ./assets/Sushi.png ***!
  \**************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
module.exports = __webpack_require__.p + "d7ef1118e9d65623dd40.png";

/***/ }),

/***/ "./css/main.scss":
/*!***********************!*\
  !*** ./css/main.scss ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "../node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "../node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "../node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "../node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_node_modules_postcss_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_main_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!../../node_modules/postcss-loader/dist/cjs.js!../../node_modules/sass-loader/dist/cjs.js!./main.scss */ "../node_modules/css-loader/dist/cjs.js!../node_modules/postcss-loader/dist/cjs.js!../node_modules/sass-loader/dist/cjs.js!./css/main.scss");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());

      options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
    
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_node_modules_postcss_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_main_scss__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_node_modules_postcss_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_main_scss__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_node_modules_postcss_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_main_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_node_modules_postcss_loader_dist_cjs_js_node_modules_sass_loader_dist_cjs_js_main_scss__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ }),

/***/ "./index.html":
/*!********************!*\
  !*** ./index.html ***!
  \********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_html_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/html-loader/dist/runtime/getUrl.js */ "../node_modules/html-loader/dist/runtime/getUrl.js");
/* harmony import */ var _node_modules_html_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_html_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_0__);
// Imports

var ___HTML_LOADER_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ./assets/Carnation.png */ "./assets/Carnation.png"), __webpack_require__.b);
var ___HTML_LOADER_IMPORT_1___ = new URL(/* asset import */ __webpack_require__(/*! ./assets/Portfolio.png */ "./assets/Portfolio.png"), __webpack_require__.b);
var ___HTML_LOADER_IMPORT_2___ = new URL(/* asset import */ __webpack_require__(/*! ./assets/Sushi.png */ "./assets/Sushi.png"), __webpack_require__.b);
var ___HTML_LOADER_IMPORT_3___ = new URL(/* asset import */ __webpack_require__(/*! ./assets/Ausbeach.mp4 */ "./assets/Ausbeach.mp4"), __webpack_require__.b);
// Module
var ___HTML_LOADER_REPLACEMENT_0___ = _node_modules_html_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_0___default()(___HTML_LOADER_IMPORT_0___);
var ___HTML_LOADER_REPLACEMENT_1___ = _node_modules_html_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_0___default()(___HTML_LOADER_IMPORT_1___);
var ___HTML_LOADER_REPLACEMENT_2___ = _node_modules_html_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_0___default()(___HTML_LOADER_IMPORT_2___);
var ___HTML_LOADER_REPLACEMENT_3___ = _node_modules_html_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_0___default()(___HTML_LOADER_IMPORT_3___);
var code = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"utf-8\" />\n    <meta http-equiv=\"x-ua-compatible\" content=\"ie=edge\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Galen Yuan | Portfolio</title>\n</head>\n<body>\n    <nav class=\"nav\" id=\"site-nav\">\n        <div class=\"container nav__content\">\n            <a class=\"nav__brand\" href=\"#hero\">Galen Yuan</a>\n            <button class=\"nav__toggle\" id=\"nav-toggle\" aria-expanded=\"false\" aria-controls=\"nav-links\">\n                <span class=\"nav__toggle-line\"></span>\n                <span class=\"nav__toggle-line\"></span>\n                <span class=\"nav__toggle-line\"></span>\n                <span class=\"sr-only\">Toggle navigation</span>\n            </button>\n            <ul class=\"nav__links\" id=\"nav-links\">\n                <li><a href=\"#hero\" data-section=\"hero\">Home</a></li>\n                <li><a href=\"#about\" data-section=\"about\">About</a></li>\n                <li><a href=\"#projects\" data-section=\"projects\">Portfolio</a></li>\n                <li><a href=\"#principles\" data-section=\"principles\">Insights</a></li>\n                <li><a href=\"#contact\" data-section=\"contact\">Contact</a></li>\n                <span class=\"nav__indicator\" id=\"nav-indicator\" aria-hidden=\"true\"></span>\n            </ul>\n        </div>\n    </nav>\n\n    <header class=\"hero\" id=\"hero\" data-section-target=\"hero\">\n        <div class=\"container hero__content\">\n            <p class=\"hero__intro\">Australian exchange student • UIUC Computer Science</p>\n            <h1 class=\"hero__title\">I’m excited about software engineering, solutions architecture, AI, and the cloud.</h1>\n            <div class=\"hero__buttons\">\n                <a class=\"btn btn--solid\" href=\"#projects\">See projects</a>\n                <button class=\"btn btn--outline\" data-modal-open=\"about-modal\">View philosophy</button>\n            </div>\n            <div class=\"hero__scroll\">\n                <span class=\"hero__scroll-shape\"></span>\n                <span class=\"hero__scroll-label\">Scroll</span>\n            </div>\n        </div>\n    </header>\n\n    <main>\n        <section class=\"section section--light\" id=\"about\" data-section-target=\"about\">\n            <div class=\"container\">\n                <header class=\"section__header\">\n                    <h2>Work Experience</h2>\n                    <p>Roles that shaped how I solve problems across business, technology, and engineering teams.</p>\n                </header>\n                <div class=\"cards cards--three\">\n                    <article class=\"card\">\n                        <h3 class=\"card__company\">KPMG</h3>\n                        <p class=\"card__role\">Audit &amp; Assurance Intern</p>\n                        <p>Supported engagement leads by testing controls, reconciling statements, and presenting dashboards that highlighted risk trends for stakeholders.</p>\n                    </article>\n                    <article class=\"card\">\n                        <h3 class=\"card__company\">Gartner</h3>\n                        <p class=\"card__role\">Technology Advisory Sales Intern</p>\n                        <p>Matched clients with research and advisory roadmaps, translating technical requirements into actionable next steps for procurement teams.</p>\n                    </article>\n                    <article class=\"card\">\n                        <h3 class=\"card__company\">IBM</h3>\n                        <p class=\"card__role\">Software Engineer</p>\n                        <p>Built internal tooling with cloud-native services, collaborated on API design reviews, and automated deployment tasks to speed up delivery.</p>\n                    </article>\n                </div>\n            </div>\n        </section>\n\n        <section class=\"section section--dark\" id=\"projects\" data-section-target=\"projects\">\n            <div class=\"container\">\n                <header class=\"section__header\">\n                    <h2>My Projects</h2>\n                </header>\n                <div class=\"carousel\" data-carousel>\n                    <button class=\"carousel__control\" data-carousel-prev aria-label=\"Previous slide\">\n                        <i class=\"fa-solid fa-chevron-left\" aria-hidden=\"true\"></i>\n                    </button>\n                    <div class=\"carousel__viewport\">\n                        <div class=\"carousel__track\" id=\"carousel-track\">\n                            <article class=\"carousel__slide\" data-slide>\n                                <img src=\"" + ___HTML_LOADER_REPLACEMENT_0___ + "\">\n                                <div class=\"carousel__text\">\n                                    <h3>Carnation Joy Website</h3>\n                                    <p>Created a simple static website for connecting carers with individuals requiring aged or disability care.</p>\n                                    <a class=\"btn btn--solid carousel__btn\" href=\"https://carnationjoycare.com.au/\" target=\"_blank\" rel=\"noopener noreferrer\">Check it out</a>\n                                </div>\n                            </article>\n                            <article class=\"carousel__slide\" data-slide>\n                                <img src=\"" + ___HTML_LOADER_REPLACEMENT_1___ + "\" alt=\"Banking app mockup\">\n                                <div class=\"carousel__text\">\n                                    <h3>Personal Portfolio</h3>\n                                    <p>My personal portfolio to help land internship</p>\n                                    <a class=\"btn btn--solid carousel__btn\" href=\"https://www.galen-yuan.com/\" target=\"_blank\" rel=\"noopener noreferrer\">CHeck it out</a>\n                                </div>\n                            </article>\n                            <article class=\"carousel__slide\" data-slide>\n                                <img src=\"" + ___HTML_LOADER_REPLACEMENT_2___ + "\" alt=\"Collaboration workspace\">\n                                <div class=\"carousel__text\">\n                                    <h3>Sushi Invoice</h3>\n                                    <p>An AI powered Invoice system that helps create, validate and send invoices</p>\n                                    <a class=\"btn btn--solid carousel__btn\" href=\"http://sushi-invoice-application.ap-southeast-2.elasticbeanstalk.com/\" target=\"_blank\" rel=\"noopener noreferrer\">CHeck it out</a>\n                                </div>\n                            </article>\n                        </div>\n                    </div>\n                    <button class=\"carousel__control\" data-carousel-next aria-label=\"Next slide\">\n                        <i class=\"fa-solid fa-chevron-right\" aria-hidden=\"true\"></i>\n                    </button>\n                </div>\n            </div>\n        </section>\n\n        <section class=\"section section--image\" id=\"principles\" data-section-target=\"principles\">\n            <div class=\"container section--image__content\">\n                <h2>Dream Role: Solutions Architect at OpenAI</h2>\n                <p>I’m focused on sharpening the skills and experiences that will help me design intelligent, scalable systems with OpenAI.</p>\n                <button class=\"btn btn--solid\" data-modal-open=\"values-modal\">See my plan</button>\n            </div>\n        </section>\n\n        <section class=\"section section--light\" id=\"favorites\" data-section-target=\"favorites\">\n            <div class=\"container\">\n                <header class=\"section__header\">\n                    <h2>My Favourite Companies</h2>\n                    <p>Organisations where I’d love to help ship thoughtful AI and cloud solutions.</p>\n                </header>\n                <div class=\"favorites-grid\">\n                    <button class=\"fav-card\" type=\"button\" data-modal-open=\"fav-openai\">\n                        <span class=\"fav-card__title\">OpenAI</span>\n                        <span class=\"fav-card__subtitle\">AI research &amp; deployment</span>\n                    </button>\n                    <button class=\"fav-card\" type=\"button\" data-modal-open=\"fav-anthropic\">\n                        <span class=\"fav-card__title\">Anthropic (Claude)</span>\n                        <span class=\"fav-card__subtitle\">Responsible language models</span>\n                    </button>\n                    <button class=\"fav-card\" type=\"button\" data-modal-open=\"fav-nvidia\">\n                        <span class=\"fav-card__title\">NVIDIA</span>\n                        <span class=\"fav-card__subtitle\">Accelerated compute</span>\n                    </button>\n                    <button class=\"fav-card\" type=\"button\" data-modal-open=\"fav-amazon\">\n                        <span class=\"fav-card__title\">Amazon Web Services</span>\n                        <span class=\"fav-card__subtitle\">Cloud architectures</span>\n                    </button>\n                    <button class=\"fav-card\" type=\"button\" data-modal-open=\"fav-amd\">\n                        <span class=\"fav-card__title\">AMD</span>\n                        <span class=\"fav-card__subtitle\">High-performance hardware</span>\n                    </button>\n                    <button class=\"fav-card\" type=\"button\" data-modal-open=\"fav-atlassian\">\n                        <span class=\"fav-card__title\">Atlassian</span>\n                        <span class=\"fav-card__subtitle\">Team collaboration tools</span>\n                    </button>\n                </div>\n            </div>\n        </section>\n\n        <section class=\"section section--video\" id=\"process\" data-section-target=\"process\">\n            <div class=\"video video--full video--overlay\">\n                <video class=\"video__player\" autoplay muted loop playsinline>\n                    <source src=\"" + ___HTML_LOADER_REPLACEMENT_3___ + "\" type=\"video/mp4\" />\n                  </video>\n                <div class=\"video__overlay\">\n                    <div class=\"video__content\">\n                        <p class=\"video__eyebrow\">Australian Coastline</p>\n                    </div>\n                </div>\n            </div>\n        </section>\n\n        <section class=\"section section--light\" id=\"contact\" data-section-target=\"contact\">\n            <div class=\"container\">\n                <header class=\"section__header section__header--center\">\n                    <h2>Contact</h2>\n                    <p>Drop a note if you would like to collaborate or share feedback.</p>\n                </header>\n                <form class=\"contact\" aria-label=\"Contact form\">\n                    <label class=\"contact__field\" for=\"name\">\n                        <span>Name</span>\n                        <input id=\"name\" name=\"name\" type=\"text\" placeholder=\"Your name\" />\n                    </label>\n                    <label class=\"contact__field\" for=\"email\">\n                        <span>Email</span>\n                        <input id=\"email\" name=\"email\" type=\"email\" placeholder=\"you@example.com\" />\n                    </label>\n                    <label class=\"contact__field\" for=\"subject\">\n                        <span>Subject</span>\n                        <input id=\"subject\" name=\"subject\" type=\"text\" placeholder=\"Project topic\" />\n                    </label>\n                    <label class=\"contact__field contact__field--wide\" for=\"message\">\n                        <span>Message</span>\n                        <textarea id=\"message\" name=\"message\" rows=\"5\" placeholder=\"Tell me about your idea\"></textarea>\n                    </label>\n                    <button class=\"btn btn--solid contact__submit\" type=\"submit\">Send message</button>\n                </form>\n                <div class=\"contact__extras\">\n                    <div>\n                        <h3><i class=\"fa-solid fa-location-dot\" aria-hidden=\"true\"></i> Based in</h3>\n                        <p>Sydney, Australia · open to remote work</p>\n                    </div>\n                    <div>\n                        <h3><i class=\"fa-solid fa-share-nodes\" aria-hidden=\"true\"></i> Socials</h3>\n                        <ul class=\"social\">\n                            <li><a href=\"https://www.linkedin.com/in/galen-yuan/\" aria-label=\"LinkedIn\"><i class=\"fa-brands fa-linkedin-in\" aria-hidden=\"true\"></i></a></li>\n                            <li><a href=\"https://github.com/Gal-Y\" aria-label=\"GitHub\"><i class=\"fa-brands fa-github\" aria-hidden=\"true\"></i></a></li>\n                        </ul>\n                    </div>\n                </div>\n            </div>\n        </section>\n    </main>\n\n    <footer class=\"footer\">\n        <div class=\"container\">\n            <p>&copy; <span id=\"year\"></span> Galen Yuan. Built with HTML, SCSS, Javascript.</p>\n        </div>\n    </footer>\n\n    <div class=\"modal\" id=\"about-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"about-modal-title\" aria-hidden=\"true\">\n        <div class=\"modal__backdrop\" data-modal-close></div>\n        <div class=\"modal__body\">\n            <button class=\"modal__close\" data-modal-close aria-label=\"Close modal\">\n                <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n            </button>\n            <h2 id=\"about-modal-title\">Why I care about design systems</h2>\n            <p>They help teams move faster without losing consistency. I like building simple component libraries that document usage and accessibility notes.</p>\n            <ul>\n                <li>Start with tokens for color, spacing, and type.</li>\n                <li>Pair designers and engineers when naming patterns.</li>\n                <li>Record examples and edge cases in the docs.</li>\n            </ul>\n        </div>\n    </div>\n\n    <div class=\"modal\" id=\"values-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"values-modal-title\" aria-hidden=\"true\">\n        <div class=\"modal__backdrop\" data-modal-close></div>\n        <div class=\"modal__body\">\n            <button class=\"modal__close\" data-modal-close aria-label=\"Close modal\">\n                <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n            </button>\n            <h2 id=\"values-modal-title\">Steps toward OpenAI</h2>\n            <ol>\n                <li>Deepen cloud and distributed systems expertise through industry projects and certifications.</li>\n                <li>Build AI-driven prototypes that highlight responsible, scalable solution design.</li>\n                <li>Contribute to technical communities and publish learnings to grow my network and impact.</li>\n            </ol>\n        </div>\n    </div>\n\n    <div class=\"modal\" id=\"fav-openai\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"fav-openai-title\" aria-hidden=\"true\">\n        <div class=\"modal__backdrop\" data-modal-close></div>\n        <div class=\"modal__body\">\n            <button class=\"modal__close\" data-modal-close aria-label=\"Close modal\">\n                <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n            </button>\n            <h2 id=\"fav-openai-title\">OpenAI</h2>\n            <p>I admire OpenAI’s focus on responsible AI deployment. Joining the solutions architecture team would let me bridge customer needs with cutting-edge models.</p>\n            <ul>\n                <li>Prototype integrations that highlight safe AI workflows.</li>\n                <li>Guide enterprises through adoption of GPT and API tooling.</li>\n            </ul>\n        </div>\n    </div>\n\n    <div class=\"modal\" id=\"fav-anthropic\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"fav-anthropic-title\" aria-hidden=\"true\">\n        <div class=\"modal__backdrop\" data-modal-close></div>\n        <div class=\"modal__body\">\n            <button class=\"modal__close\" data-modal-close aria-label=\"Close modal\">\n                <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n            </button>\n            <h2 id=\"fav-anthropic-title\">Anthropic (Claude)</h2>\n            <p>Claude’s constitutional AI approach inspires me to build systems that balance capability and safety.</p>\n            <ul>\n                <li>Create evaluation harnesses to stress-test assistant behaviour.</li>\n                <li>Work with customers on secure deployment patterns.</li>\n            </ul>\n        </div>\n    </div>\n\n    <div class=\"modal\" id=\"fav-nvidia\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"fav-nvidia-title\" aria-hidden=\"true\">\n        <div class=\"modal__backdrop\" data-modal-close></div>\n        <div class=\"modal__body\">\n            <button class=\"modal__close\" data-modal-close aria-label=\"Close modal\">\n                <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n            </button>\n            <h2 id=\"fav-nvidia-title\">NVIDIA</h2>\n            <p>Accelerators power the future of AI. I’d love to architect solutions that combine GPU infrastructure with software stacks.</p>\n            <ul>\n                <li>Design reference deployments for inference workloads.</li>\n                <li>Support partners in optimising pipelines on CUDA and Triton.</li>\n            </ul>\n        </div>\n    </div>\n\n    <div class=\"modal\" id=\"fav-amazon\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"fav-amazon-title\" aria-hidden=\"true\">\n        <div class=\"modal__backdrop\" data-modal-close></div>\n        <div class=\"modal__body\">\n            <button class=\"modal__close\" data-modal-close aria-label=\"Close modal\">\n                <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n            </button>\n            <h2 id=\"fav-amazon-title\">Amazon Web Services</h2>\n            <p>AWS combines cloud scale with AI services. I’m excited by roles that translate architecture best practices into customer success.</p>\n            <ul>\n                <li>Lead design sessions for multi-account enterprise setups.</li>\n                <li>Automate infrastructure as code with security in mind.</li>\n            </ul>\n        </div>\n    </div>\n\n    <div class=\"modal\" id=\"fav-amd\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"fav-amd-title\" aria-hidden=\"true\">\n        <div class=\"modal__backdrop\" data-modal-close></div>\n        <div class=\"modal__body\">\n            <button class=\"modal__close\" data-modal-close aria-label=\"Close modal\">\n                <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n            </button>\n            <h2 id=\"fav-amd-title\">AMD</h2>\n            <p>With GPU and CPU innovation, AMD opens doors to balanced, cost-effective compute solutions.</p>\n            <ul>\n                <li>Evaluate ROCm workloads for AI training efficiency.</li>\n                <li>Collaborate with partners to tune performance per watt.</li>\n            </ul>\n        </div>\n    </div>\n\n    <div class=\"modal\" id=\"fav-atlassian\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"fav-atlassian-title\" aria-hidden=\"true\">\n        <div class=\"modal__backdrop\" data-modal-close></div>\n        <div class=\"modal__body\">\n            <button class=\"modal__close\" data-modal-close aria-label=\"Close modal\">\n                <i class=\"fa-solid fa-xmark\" aria-hidden=\"true\"></i>\n            </button>\n            <h2 id=\"fav-atlassian-title\">Atlassian</h2>\n            <p>Atlassian products are essential for global teams. I’d love to craft integrations that streamline work for engineers.</p>\n            <ul>\n                <li>Prototype AI assistants within Jira and Confluence.</li>\n                <li>Champion developer experience across cloud and on-prem.</li>\n            </ul>\n        </div>\n    </div>\n</body>\n</html>\n";
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (code);

/***/ }),

/***/ "./js/main.js":
/*!********************!*\
  !*** ./js/main.js ***!
  \********************/
/***/ (() => {

var nav = document.getElementById('site-nav');
var navLinksList = document.getElementById('nav-links');
var navLinks = navLinksList ? Array.from(navLinksList.querySelectorAll('a[data-section]')) : [];
var navIndicator = document.getElementById('nav-indicator');
var navToggle = document.getElementById('nav-toggle');
var sections = navLinks.map(function (link) {
  return document.querySelector("[data-section-target=\"".concat(link.dataset.section, "\"]"));
}).filter(Boolean);

var setYear = function setYear() {
  var yearNode = document.getElementById('year');

  if (yearNode) {
    yearNode.textContent = new Date().getFullYear().toString();
  }
};

var smoothScroll = function smoothScroll(target) {
  if (!target) return;
  var offset = nav ? nav.offsetHeight : 0;
  var position = target.getBoundingClientRect().top + window.scrollY - offset + 2;
  window.scrollTo({
    top: position,
    behavior: 'smooth'
  });
};

var toggleMobileNav = function toggleMobileNav() {
  if (!navToggle || !navLinksList) return;
  var isOpen = navLinksList.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
};

var closeMobileNav = function closeMobileNav() {
  if (!navToggle || !navLinksList) return;
  navLinksList.classList.remove('is-open');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
};

var updateNavSize = function updateNavSize() {
  if (!nav) return;
  var shouldCompact = window.scrollY > 40;
  nav.classList.toggle('nav--compact', shouldCompact);
};

var moveIndicator = function moveIndicator(link) {
  if (!navIndicator || !link || window.matchMedia('(max-width: 768px)').matches) {
    return;
  }

  navIndicator.style.opacity = '1';
  navIndicator.style.width = "".concat(link.offsetWidth, "px");
  navIndicator.style.transform = "translateX(".concat(link.offsetLeft, "px)");
};

var highlightSection = function highlightSection() {
  if (!sections.length) return;
  var navHeight = nav ? nav.offsetHeight : 0;
  var scrolled = window.scrollY + navHeight + 4;
  var reachedBottom = Math.ceil(window.innerHeight + window.scrollY) >= Math.ceil(document.documentElement.scrollHeight);
  var activeIndex = 0;
  sections.forEach(function (section, index) {
    if (scrolled >= section.offsetTop) {
      activeIndex = index;
    }
  });

  if (reachedBottom) {
    activeIndex = navLinks.length - 1;
  }

  var activeLink = navLinks[activeIndex];
  navLinks.forEach(function (link) {
    return link.classList.toggle('is-active', link === activeLink);
  });
  moveIndicator(activeLink);
};

var handleNavInteractions = function handleNavInteractions() {
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var target = document.querySelector(link.getAttribute('href'));
      smoothScroll(target);

      if (window.matchMedia('(max-width: 768px)').matches) {
        closeMobileNav();
      }
    });
  });
  navToggle === null || navToggle === void 0 ? void 0 : navToggle.addEventListener('click', toggleMobileNav);
  navLinksList === null || navLinksList === void 0 ? void 0 : navLinksList.addEventListener('click', function (event) {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia('(max-width: 768px)').matches) {
      closeMobileNav();
    }
  });
};

var initCarousel = function initCarousel() {
  var track = document.getElementById('carousel-track');
  var slides = track ? Array.from(track.querySelectorAll('[data-slide]')) : [];
  if (!track || slides.length === 0) return;
  var index = 0;
  var prev = document.querySelector('[data-carousel-prev]');
  var next = document.querySelector('[data-carousel-next]');

  var goTo = function goTo(newIndex) {
    index = (newIndex + slides.length) % slides.length;
    track.style.transform = "translateX(-".concat(index * 100, "%)");
  };

  prev === null || prev === void 0 ? void 0 : prev.addEventListener('click', function () {
    return goTo(index - 1);
  });
  next === null || next === void 0 ? void 0 : next.addEventListener('click', function () {
    return goTo(index + 1);
  });
  var timer = window.setInterval(function () {
    return goTo(index + 1);
  }, 8000);

  var resetTimer = function resetTimer() {
    window.clearInterval(timer);
    timer = window.setInterval(function () {
      return goTo(index + 1);
    }, 8000);
  };

  prev === null || prev === void 0 ? void 0 : prev.addEventListener('click', resetTimer);
  next === null || next === void 0 ? void 0 : next.addEventListener('click', resetTimer);
  track.addEventListener('pointerdown', function () {
    return window.clearInterval(timer);
  });
};

var openModal = function openModal(id) {
  var modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
};

var closeModal = function closeModal(modal) {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');

  if (!document.querySelector('.modal.is-open')) {
    document.body.classList.remove('modal-open');
  }
};

var initModals = function initModals() {
  var openButtons = document.querySelectorAll('[data-modal-open]');
  var closeButtons = document.querySelectorAll('[data-modal-close]');
  openButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-modal-open');
      if (target) openModal(target);
    });
  });
  closeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var modal = btn.closest('.modal');
      if (modal) closeModal(modal);
    });
  });
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches('[data-modal-close]')) {
      var modal = target.closest('.modal');
      if (modal) closeModal(modal);
    }

    if (target.classList.contains('modal__backdrop')) {
      var _modal = target.closest('.modal');

      if (_modal) closeModal(_modal);
    }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      var modal = document.querySelector('.modal.is-open');

      if (modal instanceof HTMLElement) {
        closeModal(modal);
      }
    }
  });
};

var handleScroll = function handleScroll() {
  updateNavSize();
  highlightSection();
};

var handleResize = function handleResize() {
  highlightSection();
};

var init = function init() {
  setYear();
  handleNavInteractions();
  initCarousel();
  initModals();
  updateNavSize();
  highlightSection();
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('resize', handleResize);
};

document.addEventListener('DOMContentLoaded', init);

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = document.baseURI || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!******************!*\
  !*** ./index.js ***!
  \******************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _index_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.html */ "./index.html");
/* harmony import */ var _css_main_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./css/main.scss */ "./css/main.scss");
/* harmony import */ var _js_main_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./js/main.js */ "./js/main.js");
/* harmony import */ var _js_main_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_js_main_js__WEBPACK_IMPORTED_MODULE_2__);
/*
 * This is the main entry point for Webpack, the compiler & dependency loader.
 * All files that are necessary for your web page and need to be 'watched' for changes should be included here!
 */
// HTML Files
 // Stylesheets

 // Scripts


})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map