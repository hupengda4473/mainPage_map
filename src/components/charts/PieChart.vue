<script setup>
import * as echarts from 'echarts';
import {onMounted, ref} from "vue";

let $chart = ref();

const option = {
  title: {
    text: '消耗占比',
    left: 'center',
    top: 'center',
    textStyle: {
      color: '#ffffff99',
      fontSize: 16,
      fontWeight: 'bold'
    }
  },
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#5EF3FB',
    borderWidth: 1,
    textStyle: {
      color: '#fff',
      fontSize: 12
    },
    formatter: function(params) {
      if (params.seriesIndex === 1) { // 只对主数据环显示tooltip
        return `${params.name}<br/>${params.value}%`;
      }
      return '';
    }
  },
  series: [
    // 外圈光效
    {
      type: 'pie',
      radius: ['66%', '72%'],
      silent: true,
      z: 0,
      label: { show: false },
      data: [
        {
          value: 100,
          itemStyle: {
            color: new echarts.graphic.RadialGradient(0.5, 0.5, 0.5, [
              { offset: 0, color: 'rgba(0,255,255,0.0)' },
              { offset: 0.7, color: 'rgba(0,255,255,0.2)' },
              { offset: 1, color: 'rgba(0,255,255,0.4)' }
            ])
          }
        }
      ]
    },
    // 主数据环
    {
      type: 'pie',
      radius: ['50%', '62%'],
      clockwise: false,
      startAngle: 220, // 控制起始角度
      label: { show: false },
      labelLine: { show: false },
      itemStyle: { borderWidth: 2, borderColor: '#000' }, // 分隔效果
      emphasis: {
        scale: true,
        scaleSize: 5,
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(94, 243, 251, 0.5)',
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      },
      data: [
        {
          name: '类别A',
          value: 15,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
              { offset: 0, color: '#fbe158' },
              { offset: 1, color: '#f5d442' }
            ])
          }
        },
        {
          name: '类别B',
          value: 35,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
              { offset: 0, color: '#4fd0ff' },
              { offset: 1, color: '#3fa7ff' }
            ])
          }
        },
        {
          name: '类别C',
          value: 25,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
              { offset: 0, color: '#40ffb3' },
              { offset: 1, color: '#23c28b' }
            ])
          }
        },
        {
          name: '其他',
          value: 25,
          itemStyle: { color: 'rgba(255,255,255,0.08)' }
        }
      ]
    },
    // 内圈装饰
    {
      type: 'pie',
      radius: ['44%', '48%'],
      silent: true,
      z: 0,
      label: { show: false },
      data: [
        {
          value: 100,
          itemStyle: {
            color: 'rgba(0,255,255,0.15)'
          }
        }
      ]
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