<script setup>
import * as echarts from 'echarts';
import {onMounted, ref} from "vue";

let $chart = ref();

const option = {
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#5EF3FB',
    borderWidth: 1,
    textStyle: {
      color: '#fff',
      fontSize: 12
    },
    formatter: function(params) {
      let result = params[0].axisValue + '<br/>';
      params.forEach(param => {
        result += `${param.marker}${param.seriesName}: ${param.value}<br/>`;
      });
      return result;
    }
  },
  legend: {
    data: ['2022年', '2023年'],
    textStyle: { color: '#ffffff99' },
    //定位
    top: 20
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['2023/04', '2023/06', '2023/08', '2023/10', '2023/12', '2024/02'],
    axisLine: { lineStyle: { color: '#ffffff11' } },
    axisLabel: { color: '#ffffff99' }
  },
  yAxis: {
    type: 'value',
    axisLine: { lineStyle: { color: '#ffffff11' } },
    axisLabel: { color: '#ffffff99' },
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }
  },
  series: [
    {
      name: '2022年',
      type: 'line',
      smooth: true,
      symbol: 'none',
      lineStyle: {
        width: 3,
        color: '#6cb6ff'
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(108,182,255,0.5)' },
          { offset: 1, color: 'rgba(108,182,255,0)' }
        ])
      },
      emphasis: {
        lineStyle: {
          width: 5,
          shadowBlur: 10,
          shadowColor: 'rgba(108,182,255,0.8)',
          shadowOffsetX: 0,
          shadowOffsetY: 0
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(108,182,255,0.7)' },
            { offset: 1, color: 'rgba(108,182,255,0.2)' }
          ])
        }
      },
      data: [1200, 800, 1500, 900, 1400, 1300]
    },
    {
      name: '2023年',
      type: 'line',
      smooth: true,
      symbol: 'none',
      lineStyle: {
        width: 3,
        color: '#7be38a'
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(123,227,138,0.5)' },
          { offset: 1, color: 'rgba(123,227,138,0)' }
        ])
      },
      emphasis: {
        lineStyle: {
          width: 5,
          shadowBlur: 10,
          shadowColor: 'rgba(123,227,138,0.8)',
          shadowOffsetX: 0,
          shadowOffsetY: 0
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(123,227,138,0.7)' },
            { offset: 1, color: 'rgba(123,227,138,0.2)' }
          ])
        }
      },
      data: [1000, 900, 1100, 1000, 950, 1200]
    }
  ]
};

onMounted(() => {
  let myChart = echarts.init($chart.value);
  option && myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize();
  });
});

</script>

<template>
  <div class="chart_screen" ref="$chart"></div>
</template>

<style scoped>
  .chart_screen {
    box-sizing: border-box;
    width: calc(100% - 24px); /* 假设左右各 20px 间距 */
    height: calc(100% - 24px); /* 假设上下各 20px 间距 */
    margin: 12px;
  }
</style>