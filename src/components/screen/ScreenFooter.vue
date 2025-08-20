<script setup>

</script>

<template>
  <div class="bottom-tray" style="translate: none; rotate: none; scale: none; opacity: 1; transform: translate(0px, 0px);">
    <div class="svg-line-animation bottom-svg-line-left">
      <svg width="100%" height="100%" viewBox="0 0 721 57" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="radialGradient-56" cx="50%" cy="50%" fx="100%" fy="50%" r="50%">
            <stop offset="0%" stop-color="#fff" stop-opacity="1"></stop><stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
          </radialGradient>
          <mask id="svgline-56"><circle r="50" cx="0" cy="0" fill="url(#radialGradient-56)">
            <animateMotion begin="0s" dur="3s" path="M1 56.6105C1 31.5123 185.586 10.0503 451.904 1.35519C458.942 1.12543 465.781 4.00883 470.505 9.22964L484.991 25.2383C487.971 28.4775 492.938 30.4201 498.254 30.4201H720.142" rotate="auto" keyPoints="0;1" keyTimes="0;1" repeatCount="indefinite"></animateMotion>
          </circle>
          </mask>
        </defs>
        <path class="path-line" d="M1 56.6105C1 31.5123 185.586 10.0503 451.904 1.35519C458.942 1.12543 465.781 4.00883 470.505 9.22964L484.991 25.2383C487.971 28.4775 492.938 30.4201 498.254 30.4201H720.142" stroke="#30DCFF" stroke-width="2" mask="url(#svgline-56)"></path>
      </svg>
    </div>
    <div class="svg-line-animation bottom-svg-line-left bottom-svg-line-right">
      <svg width="100%" height="100%" viewBox="0 0 721 57" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="radialGradient-57" cx="50%" cy="50%" fx="100%" fy="50%" r="50%">
            <stop offset="0%" stop-color="#fff" stop-opacity="1"></stop>
            <stop offset="100%" stop-color="#fff" stop-opacity="0"></stop>
          </radialGradient>
          <mask id="svgline-57">
            <circle r="50" cx="0" cy="0" fill="url(#radialGradient-57)">
              <animateMotion begin="0s" dur="3s" path="M1 56.6105C1 31.5123 185.586 10.0503 451.904 1.35519C458.942 1.12543 465.781 4.00883 470.505 9.22964L484.991 25.2383C487.971 28.4775 492.938 30.4201 498.254 30.4201H720.142" rotate="auto" keyPoints="0;1" keyTimes="0;1" repeatCount="indefinite"></animateMotion>
            </circle>
          </mask>
        </defs>
        <path class="path-line" d="M1 56.6105C1 31.5123 185.586 10.0503 451.904 1.35519C458.942 1.12543 465.781 4.00883 470.505 9.22964L484.991 25.2383C487.971 28.4775 492.938 30.4201 498.254 30.4201H720.142" stroke="#30DCFF" stroke-width="2" mask="url(#svgline-57)"></path>
      </svg>
    </div>
    <div class="bottom-tray-arrow">
      <img src="@/assets/screen/bottom-menu-arrow-big.svg" alt="">
      <img src="@/assets/screen/bottom-menu-arrow-small.svg" alt="">
    </div>
    <div class="bottom-menu">
      <div class="bottom-menu-item is-active">
        <span>柱状图</span>
      </div>
      <div class="bottom-menu-item">
        <span>告警点位</span>
      </div>
      <div class="bottom-menu-item">
        <span>轨道路线</span>
      </div>
      <div class="bottom-menu-item">
        <span>热力图</span>
      </div>
    </div>
    <div class="bottom-tray-arrow is-reverse">
      <img src="@/assets/screen/bottom-menu-arrow-big.svg" alt="">
      <img src="@/assets/screen/bottom-menu-arrow-small.svg" alt="">
    </div>
  </div>
</template>

<style scoped>
.bottom-tray {
  z-index: 3;
  width: 1920px;
  height: 90px;
  box-sizing: border-box;
  padding-top: 20px;
  display: flex
;
  justify-content: center;
  background: url('@/assets/screen/bottom-menu-bg.png') no-repeat;
  background-size: contain;
}
.bottom-svg-line-left, .bottom-svg-line-right {
  position: absolute;
  right: 50%;
  width: 721px;
  height: 57px;
  margin-right: -5px;
  bottom: -21px;
}
svg:not(:root) {
  overflow-clip-margin: content-box;
  overflow: hidden;
}
.bottom-svg-line-left, .bottom-svg-line-right {
  position: absolute;
  right: 50%;
  width: 721px;
  height: 57px;
  margin-right: -5px;
  bottom: -21px;
}
.bottom-svg-line-right {
  transform: scaleX(-1);
  left: 50%;
  right: inherit;
  margin-right: inherit;
  margin-left: -5px;
}
.bottom-tray-arrow {
  display: flex;
  align-items: center;
  height: 30px;
}
.bottom-tray-arrow img {
  animation: arrowAnimate 2s ease-in-out infinite;
}
.bottom-tray-arrow.is-reverse {
  transform: scaleX(-1);
}
@keyframes arrowAnimate {
  0% {
    transform: translate(0);
  }
  50% {
    transform: translate(100%);
  }
  100% {
    transform: translate(0);
  }
}
@keyframes arrowAnimate2 {
  0% {
    transform: translate(0);
  }
  50% {
    transform: translate(90%);
  }
  100% {
    transform: translate(0);
  }
}
.bottom-tray-arrow img {
  animation: arrowAnimate 2s ease-in-out infinite;
}
.bottom-tray-arrow img:last-child {
  animation: arrowAnimate2 2s ease-in-out infinite;
}

.bottom-tray .bottom-menu {
  display: flex;
  padding: 0 20px;
}

.bottom-tray .bottom-menu-item:hover, .bottom-tray .bottom-menu-item.is-active {
  background: url(@/assets/screen/bottom-menu-btn-hover.png) no-repeat;
  background-size: 100%;
}
.bottom-tray .bottom-menu-item {
  width: 100px;
  height: 32px;
  background: url(@/assets/screen/bottom-menu-btn.png) no-repeat;
  background-size: 100%;
  font-size: 15px;
  letter-spacing: 1.6px;
  text-align: center;
  line-height: 30px;
  cursor: pointer;
  pointer-events: all;
}
</style>