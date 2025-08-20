<script setup>
import * as echarts from 'echarts';
import {onMounted, ref} from "vue";

let $chart = ref();

const option = {
  grid: {
    top: 40,
    bottom: 40,
    left: 50,
    right: 20
  },
  xAxis: {
    type: 'category',
    data: ['农产品', '能源', '金属', '化工', '木材'],
    axisLine: { lineStyle: { color: '#ffffff11' } },
    axisTick: { show: false },
    axisLabel: { color: '#ffffff99' }
  },
  yAxis: {
    type: 'value',
    // name: '亿元',
    min: 0,
    max: 150,
    interval: 30,
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: '#ffffff99' },
    splitLine: {
      show: true,
      lineStyle: {
        color: '#fff1', // 横线颜色
        type: 'solid', // 实线
        width: 1
      }
    }
  },
  series: [
    {
      name: '数据',
      type: 'bar',
      data: [100, 120, 150, 110, 100],
      barWidth: 4,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#5EF3FB' }, // 顶部亮色
          { offset: 1, color: '#008BFF' }  // 底部深色
        ]),
        borderRadius: [3, 3, 0, 0]
      },
      label: {
        show: true,
        position: 'top',
        // backgroundColor: '#000', // 背景黑色
        borderColor: '#afc7c8',
        borderWidth: 1,
        borderRadius: 3,
        padding: [4, 4, 2],
        color: '#afc7c8',
        fontSize: 12,
        formatter: '{c}'
      }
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