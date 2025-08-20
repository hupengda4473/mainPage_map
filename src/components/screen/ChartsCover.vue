<script setup>

import BarChart from "@/components/charts/BarChart.vue";
import LineChart from "@/components/charts/LineChart.vue";
import PieChart from "@/components/charts/PieChart.vue";
import ScreenHeader from "@/components/screen/ScreenHeader.vue";
import ScreenFooter from "@/components/screen/ScreenFooter.vue";
</script>

<template>
  <div class="main_screen">
    <screen-header></screen-header>
    <div class="content screen">
      <div class="left cover ">

        <div class="chart_cell ">
          <div class="title ">
            <div class="title-content">
              <span>xx统计图</span>
              <select class="title-dropdown">
                <option value="option1">选项1</option>
                <option value="option2">选项2</option>
                <option value="option3">选项3</option>
              </select>
            </div>
          </div>
          <div class="content">
            <bar-chart></bar-chart>
          </div>
        </div>

        <div class="chart_cell">
          <div class="title">xx统计图</div>
          <div class="content">
            <line-chart></line-chart>
          </div>
        </div>

        <div class="chart_cell">
          <div class="title">xx统计图</div>
          <div class="content">
            <pie-chart></pie-chart>
          </div>
        </div>

        <div class="chart_cell">
          <div class="title">xx统计图</div>
          <div class="content">
            <bar-chart></bar-chart>
          </div>
        </div>

      </div>
      <div class="right cover">

        <div class="chart_cell ">
          <div class="title ">xx统计图</div>
          <div class="content">
            <pie-chart></pie-chart>
          </div>
        </div>

        <div class="chart_cell">
          <div class="title">xx统计图</div>
          <div class="content">
            <line-chart></line-chart>
          </div>
        </div>

        <div class="chart_cell">
          <div class="title">xx统计图</div>
          <div class="content">
            <bar-chart></bar-chart>
          </div>
        </div>

        <div class="chart_cell">
          <div class="title">xx统计图</div>
          <div class="content">
            <bar-chart></bar-chart>
          </div>
        </div>

      </div>
    </div>
    <screen-footer></screen-footer>
  </div>
</template>

<style scoped>
.grayed {
  background: #fff3;
}
.main_screen {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100%;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.content.screen {
  position: relative;
  height: 0;
  width: 100%;
  flex-grow: 2;
  margin: 12px 0 0;
}
.cover {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 25vw;
  display: flex;
  flex-direction: column;
  pointer-events: auto;
}
.cover.left {
  left: 24px;
}
.cover.right {
  right: 24px;
}

.chart_cell {
  height: 0;
  flex-grow: 2;
  display: flex;
  flex-direction: column;
}
.cover>.chart_cell:not(:last-child) {
  margin-bottom: 1vh;
}
.chart_cell .title {
  display: flex;
  flex-direction: column;
  position: relative;
  font-size: 1.5vh;
  font-weight: bold;
  padding: 0.5vh 36px;
  color: #fff;
  border-bottom-left-radius: 100px;
  border-bottom: 2px solid rgb(102, 157, 197);
  box-shadow: rgb(73, 113, 142) 2px -12px 5px -5px inset;
  -webkit-mask-image: linear-gradient(to right, black 70%, transparent 98%);
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
}

.title-content {
  display: flex;
  align-items: center;
  /* justify-content: space-between; */
  width: 100%;
}

.title-dropdown {
  margin-left: 12px;
  background: transparent;
  border: 1px solid rgb(102, 157, 197);
  border-radius: 4px;
  color: #fff;
  font-size: 1.2vh;
  padding: 2px 8px;
  cursor: pointer;
  outline: none;
  transition: all 0.3s ease;
}

.title-dropdown:hover {
  background: rgba(102, 157, 197, 0.2);
  border-color: #5EF3FB;
  box-shadow: 0 0 8px rgba(94, 243, 251, 0.5);
}

.title-dropdown:focus {
  border-color: #5EF3FB;
  box-shadow: 0 0 12px rgba(94, 243, 251, 0.7);
}

.title-dropdown option {
  background: #333;
  color: #fff;
  border: none;
}

.chart_cell .title:after {
  position: absolute;
  content: "";
  top: 8px;
  right: 2px;
  left: 16px;
  bottom: 2px;
  border-bottom-left-radius: 100px;
  border-bottom: 2px solid rgb(102, 157, 197);
  box-shadow: rgb(67, 116, 142) 3px -9px 5px -5px inset;
  filter: blur(0px);
  -webkit-mask-image: linear-gradient(to right, black 70%, transparent 98%);
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  pointer-events: none;
}

.chart_cell>.content {
  height: 0;
  flex-grow: 2;
}

</style>