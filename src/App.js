import React from 'react';
import { Table, Card, Row, Col } from 'antd';
import ReactECharts from 'echarts-for-react';
import data from './data.json';
import 'antd/dist/reset.css';

function App() {
  // 表格列定义
  const columns = [
    { title: '统计时段', dataIndex: 'period', key: 'period', fixed: 'left', width: 180 },
    { title: '用户数（万人）', dataIndex: 'users', key: 'users' },
    { title: '用户数变化（万人）', dataIndex: 'userChange', key: 'userChange' },
    { title: '5G流量日均（TB）', dataIndex: 'traffic5G', key: 'traffic5G' },
    { title: '5G流量变化（TB）', dataIndex: 'traffic5GChange', key: 'traffic5GChange' },
    { title: '4G流量日均（TB）', dataIndex: 'traffic4G', key: 'traffic4G' },
    { title: '4G流量变化（TB）', dataIndex: 'traffic4GChange', key: 'traffic4GChange' },
    { title: '5G话务量日均（万Erl）', dataIndex: 'voice5G', key: 'voice5G' },
    { title: '5G话务量变化（万Erl）', dataIndex: 'voice5GChange', key: 'voice5GChange' },
    { title: '4G话务量日均（万Erl）', dataIndex: 'voice4G', key: 'voice4G' },
    { title: '4G话务量变化（万Erl）', dataIndex: 'voice4GChange', key: 'voice4GChange' },
  ];

  // 将 JSON 转换为表格数据
  const tableData = data.periods.map((period, index) => ({
    key: index,
    period,
    users: data.users[index],
    userChange: data.userChanges[index] ?? '-',
    traffic5G: data.traffic5G[index],
    traffic5GChange: data.traffic5GChanges[index] ?? '-',
    traffic4G: data.traffic4G[index],
    traffic4GChange: data.traffic4GChanges[index] ?? '-',
    voice5G: data.voice5G[index],
    voice5GChange: data.voice5GChanges[index] ?? '-',
    voice4G: data.voice4G[index],
    voice4GChange: data.voice4GChanges[index] ?? '-',
  }));

  // 图表配置：用户数趋势
  const userChartOption = {
    title: { text: '用户数变化趋势' },
    xAxis: { type: 'category', data: data.periods },
    yAxis: { type: 'value', name: '万人' },
    series: [{ data: data.users, type: 'line', smooth: true, name: '用户数' }],
    tooltip: { trigger: 'axis' },
  };

  // 流量趋势（5G和4G）
  const trafficChartOption = {
    title: { text: '流量趋势' },
    xAxis: { type: 'category', data: data.periods },
    yAxis: { type: 'value', name: 'TB' },
    series: [
      { data: data.traffic5G, type: 'line', smooth: true, name: '5G流量' },
      { data: data.traffic4G, type: 'line', smooth: true, name: '4G流量' },
    ],
    tooltip: { trigger: 'axis' },
  };

  // 话务量趋势
  const voiceChartOption = {
    title: { text: '话务量趋势' },
    xAxis: { type: 'category', data: data.periods },
    yAxis: { type: 'value', name: '万Erl' },
    series: [
      { data: data.voice5G, type: 'line', smooth: true, name: '5G话务量' },
      { data: data.voice4G, type: 'line', smooth: true, name: '4G话务量' },
    ],
    tooltip: { trigger: 'axis' },
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>{data.title}</h1>

      {/* 图表区域 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card>
            <ReactECharts option={userChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <ReactECharts option={trafficChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <ReactECharts option={voiceChartOption} style={{ height: 300 }} />
          </Card>
        </Col>
      </Row>

      {/* 表格区域 */}
      <Card title="详细数据">
        <Table
          columns={columns}
          dataSource={tableData}
          scroll={{ x: 1500 }}
          pagination={false}
          bordered
        />
      </Card>
    </div>
  );
}

export default App;