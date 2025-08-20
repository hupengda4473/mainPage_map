<script setup>

</script>

<template>
  <div class="header">
    <div class="m-header" style="translate: none; rotate: none; scale: none; opacity: 1; transform: translate(0px, 0px);">
      <div class="m-header-wrap">
        <div class="m-header-title">浙江省数据可视化平台</div>
        <div class="m-header-subtext">Zhejiang Province Data Visualization Platform</div>
      </div>
      <div class="m-header-line"><div class="svg-line-animation m-header-line-left"><svg width="100%" height="100%" viewBox="0 0 961 79" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="radialGradient-18" cx="50%" cy="50%" fx="100%" fy="50%" r="50%"><stop offset="0%" stop-color="#fff" stop-opacity="1"></stop><stop offset="100%" stop-color="#fff" stop-opacity="0"></stop></radialGradient><mask id="svgline-18"><circle r="100" cx="0" cy="0" fill="url(#radialGradient-18)"><animateMotion begin="0s" dur="3s" path="M1 1.52783L535 25.6808C552.73 26.5835 571.454 31.3851 588.834 39.2194C593.758 41.4385 598.692 43.7289 603.643 46.0273C633.567 59.9182 664.121 74.1016 696.754 74.6262C696.765 74.6264 696.775 74.6265 696.786 74.6267C821.602 76.5993 879.336 78 961 78" rotate="auto" keyPoints="0;1" keyTimes="0;1" repeatCount="indefinite"></animateMotion></circle></mask></defs><path class="path-line" d="M1 1.52783L535 25.6808C552.73 26.5835 571.454 31.3851 588.834 39.2194C593.758 41.4385 598.692 43.7289 603.643 46.0273C633.567 59.9182 664.121 74.1016 696.754 74.6262C696.765 74.6264 696.775 74.6265 696.786 74.6267C821.602 76.5993 879.336 78 961 78" stroke="#30DCFF" stroke-width="2" mask="url(#svgline-18)"></path></svg></div><div class="svg-line-animation m-header-line-right"><svg width="100%" height="100%" viewBox="0 0 961 79" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="radialGradient-19" cx="50%" cy="50%" fx="100%" fy="50%" r="50%"><stop offset="0%" stop-color="#fff" stop-opacity="1"></stop><stop offset="100%" stop-color="#fff" stop-opacity="0"></stop></radialGradient><mask id="svgline-19"><circle r="100" cx="0" cy="0" fill="url(#radialGradient-19)"><animateMotion begin="0s" dur="3s" path="M1 1.52783L535 25.6808C552.73 26.5835 571.454 31.3851 588.834 39.2194C593.758 41.4385 598.692 43.7289 603.643 46.0273C633.567 59.9182 664.121 74.1016 696.754 74.6262C696.765 74.6264 696.775 74.6265 696.786 74.6267C821.602 76.5993 879.336 78 961 78" rotate="auto" keyPoints="0;1" keyTimes="0;1" repeatCount="indefinite"></animateMotion></circle></mask></defs><path class="path-line" d="M1 1.52783L535 25.6808C552.73 26.5835 571.454 31.3851 588.834 39.2194C593.758 41.4385 598.692 43.7289 603.643 46.0273C633.567 59.9182 664.121 74.1016 696.754 74.6262C696.765 74.6264 696.775 74.6265 696.786 74.6267C821.602 76.5993 879.336 78 961 78" stroke="#30DCFF" stroke-width="2" mask="url(#svgline-19)"></path></svg></div></div>
    </div>
    <div class="top-menu" style="translate: none; rotate: none; scale: none; opacity: 1; transform: translate(0px, 0px);">
      <div class="m-menu">
        <div class="m-menu-item is-active">经济概览</div>
        <div class="m-menu-item">导航栏</div>
        <div class="m-menu-item">导航栏</div>
        <div class="top-menu-mid-space"></div>
        <div class="m-menu-item">导航栏</div>
        <div class="m-menu-item">导航栏</div>
        <div class="m-menu-item">导航栏</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.m-header {
  position: relative;
  left: 0;
  top: 0;
  right: 0;
  width: 100%;
  height: 90px;
  z-index: 2;
}
.m-header-title {
  color: #fff;
  font-size: 36px;
  letter-spacing: 1px;
  font-family: "Microsoft YaHei UI";
  background: -webkit-linear-gradient(rgb(104, 200, 246), rgb(255, 255, 255));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.m-header-subtext {
  opacity: .64;
  font-size: 14px;
  letter-spacing: 3px;
  font-weight: 300;
  font-family: D-DIN;
  line-height: 14.4px;
  color: #c4f3fe;
  margin-top: -6px;
}

.m-header-wrap {
  position: absolute;
  left: 50%;
  transform: translate(-50%);
  width: 1920px;
  height: 90px;
  margin: 0 auto;
  background: url('@/assets/screen/header.png');
  background-size: 100%;
  text-align: center;
  box-sizing: border-box;
  padding-top: 10px;
}

.top-menu {
  position: absolute;
  left: 0;
  right: 0;
  top: 40px;
  z-index: 3;
  display: flex;
  justify-content: center;
}
.m-menu {
  display: flex;
}
.top-menu .top-menu-mid-space {
  width: 800px;
}
.m-menu-item:hover, .m-menu-item.is-active {
  color: #fff;
  background-image: url('@/assets/screen/menu-btn-hover.png');
}
.m-menu-item {
  position: relative;
  z-index: 1;
  display: flex
;
  align-items: center;
  pointer-events: all;
  justify-content: center;
  width: 100px;
  height: 32px;
  background-image: url('@/assets/screen/menu-btn.png');
  background-size: 100%;
  color: #fff9;
  font-size: 16px;
  margin: 0 12px;
  cursor: pointer;
}

.img.fullWidth {
  display: block;
  width: 100%;
}
.m-header-line-left {
  position: absolute;
  right: 50%;
  top: 11px;
  width: 961px;
  height: 79px;
  margin-right: 14px;
}
svg:not(:root) {
  overflow-clip-margin: content-box;
  overflow: hidden;
}
.m-header-line-right {
  position: absolute;
  left: 50%;
  top: 11px;
  width: 961px;
  height: 79px;
  margin-left: -14px;
  transform: scaleX(-1);
}
</style>