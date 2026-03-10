import React, { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const DataAnalysisDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // ข้อมูลคะแนนความสนุก
  const scoreData = [
    { score: 5, count: 1, percentage: 3.1 },
    { score: 6, count: 17, percentage: 53.1 },
    { score: 7, count: 1, percentage: 3.1 },
    { score: 8, count: 1, percentage: 3.1 },
    { score: 9, count: 2, percentage: 6.2 },
    { score: 10, count: 10, percentage: 31.2 }
  ];

  // ข้อมูลกิจกรรม
  const activityData = [
    { name: 'ISBC Inspiration', count: 23, percentage: 74.2, avgScore: 7.74 },
    { name: 'ISBC Maker', count: 23, percentage: 74.2, avgScore: 7.91 },
    { name: 'ISBC Bar', count: 21, percentage: 67.7, avgScore: 8.00 },
    { name: 'ISBC Smart life', count: 21, percentage: 67.7, avgScore: 7.81 }
  ];

  // ข้อมูลจำนวนกิจกรรมที่เลือก
  const activityCountData = [
    { count: 1, people: 9, percentage: 29.0, avgScore: 6.00 },
    { count: 2, people: 4, percentage: 12.9, avgScore: 7.50 },
    { count: 3, people: 1, percentage: 3.2, avgScore: 6.00 },
    { count: 4, people: 17, percentage: 54.8, avgScore: 8.24 }
  ];

  // ข้อมูลเวลา
  const timeData = [
    { hour: '09:00', count: 6 },
    { hour: '10:00', count: 16 },
    { hour: '11:00', count: 10 }
  ];

  // คำที่ใช้บ่อย
  const wordData = [
    { text: 'เริ่ด', value: 3 },
    { text: 'สนุก', value: 2 },
    { text: 'ดีงาม', value: 1 },
    { text: 'อร่อย', value: 1 }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  const stats = [
    { label: 'จำนวนผู้ตอบ', value: '32 คน', icon: '👥', color: 'bg-blue-500' },
    { label: 'คะแนนเฉลี่ย', value: '7.50/10', icon: '⭐', color: 'bg-green-500' },
    { label: 'ความพึงพอใจ', value: 'สูง', icon: '😊', color: 'bg-yellow-500' },
    { label: 'กิจกรรมยอดนิยม', value: 'ทั้ง 4 อย่าง', icon: '🎯', color: 'bg-purple-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📊 การวิเคราะห์ข้อมูล ISBC</h1>
          <p className="text-gray-600">วิเคราะห์ความสนุกและกิจกรรมที่ชื่นชอบ</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-transform">
              <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3`}>
                {stat.icon}
              </div>
              <p className="text-gray-600 text-sm">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-6 p-2">
          <div className="flex gap-2">
            {['overview', 'activities', 'scores', 'time'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab === 'overview' && '📈 ภาพรวม'}
                {tab === 'activities' && '🎯 กิจกรรม'}
                {tab === 'scores' && '⭐ คะแนน'}
                {tab === 'time' && '⏰ เวลา'}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* การกระจายคะแนนความสนุก */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">การกระจายคะแนนความสนุก</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={scoreData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="score" label={{ value: 'คะแนน', position: 'insideBottom', offset: -5 }} />
                      <YAxis label={{ value: 'จำนวนคน', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-gray-600 text-sm">ค่าเฉลี่ย</p>
                      <p className="text-2xl font-bold text-blue-600">7.50</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">ค่ามัธยฐาน</p>
                      <p className="text-2xl font-bold text-green-600">6.0</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">ส่วนเบี่ยงเบน</p>
                      <p className="text-2xl font-bold text-purple-600">1.90</p>
                    </div>
                  </div>
                </div>

                {/* ความนิยมกิจกรรม */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">ความนิยมของกิจกรรม</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={activityData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" label={{ value: 'จำนวนคน', position: 'insideBottom', offset: -5 }} />
                      <YAxis dataKey="name" type="category" width={120} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#10B981" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Insights */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">💡 ข้อค้นพบสำคัญ</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <p className="font-semibold mb-2">📊 คะแนนความสนุก</p>
                    <p className="text-sm">กว่าครึ่ง (53%) ให้คะแนน 6 และอีก 31% ให้คะแนนเต็ม 10</p>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <p className="font-semibold mb-2">🎯 กิจกรรม</p>
                    <p className="text-sm">55% เลือกกิจกรรมทั้ง 4 อย่าง และมีคะแนนเฉลี่ย 8.24</p>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <p className="font-semibold mb-2">⭐ ยอดนิยม</p>
                    <p className="text-sm">ISBC Inspiration และ Maker ได้รับความนิยมสูงสุด (74%)</p>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-lg p-4">
                    <p className="font-semibold mb-2">💬 ความรู้สึก</p>
                    <p className="text-sm">คำที่ใช้บ่อยสุดคือ "เริ่ด" และ "สนุก"</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'activities' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* คะแนนเฉลี่ยแต่ละกิจกรรม */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">คะแนนเฉลี่ยแต่ละกิจกรรม</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={activityData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="name" />
                      <PolarRadiusAxis angle={90} domain={[0, 10]} />
                      <Radar name="คะแนนเฉลี่ย" dataKey="avgScore" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 text-center">🏆 คะแนนสูงสุด: ISBC Bar (8.00)</p>
                  </div>
                </div>

                {/* จำนวนกิจกรรมที่เลือก */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">จำนวนกิจกรรมที่เลือก</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={activityCountData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ count, percentage }) => `${count} กิจกรรม (${percentage.toFixed(0)}%)`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="people"
                      >
                        {activityCountData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* ความสัมพันธ์ */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">ความสัมพันธ์: จำนวนกิจกรรม vs คะแนนความสนุก</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={activityCountData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="count" label={{ value: 'จำนวนกิจกรรมที่เลือก', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'คะแนนเฉลี่ย', angle: -90, position: 'insideLeft' }} domain={[0, 10]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="avgScore" stroke="#F59E0B" strokeWidth={3} dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    📈 <strong>แนวโน้ม:</strong> คนที่เลือกกิจกรรม 4 อย่างมีคะแนนความสนุกเฉลี่ยสูงสุด (8.24) 
                    ขณะที่เลือก 1 หรือ 3 อย่างมีคะแนนต่ำกว่า (6.00)
                  </p>
                </div>
              </div>

              {/* รายละเอียดกิจกรรม */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">รายละเอียดแต่ละกิจกรรม</h2>
                <div className="space-y-4">
                  {activityData.map((activity, idx) => (
                    <div key={idx} className="border-l-4 border-blue-500 pl-4 py-3 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-gray-800">{activity.name}</h3>
                          <p className="text-sm text-gray-600">
                            {activity.count} คนเลือก ({activity.percentage}%)
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-600">{activity.avgScore.toFixed(2)}</p>
                          <p className="text-xs text-gray-600">คะแนนเฉลี่ย</p>
                        </div>
                      </div>
                      <div className="mt-2 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full" 
                          style={{ width: `${activity.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'scores' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* กราฟแท่งคะแนน */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">การกระจายคะแนนแบบละเอียด</h2>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={scoreData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="score" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3B82F6">
                        {scoreData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Pie Chart คะแนน */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">สัดส่วนคะแนน</h2>
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={scoreData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ score, percentage }) => `${score} (${percentage.toFixed(0)}%)`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {scoreData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* ตารางสรุป */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">ตารางสรุปคะแนน</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left">คะแนน</th>
                        <th className="px-4 py-3 text-center">จำนวนคน</th>
                        <th className="px-4 py-3 text-center">เปอร์เซ็นต์</th>
                        <th className="px-4 py-3 text-left">กราฟ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scoreData.map((item, idx) => (
                        <tr key={idx} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 font-semibold">{item.score}</td>
                          <td className="px-4 py-3 text-center">{item.count}</td>
                          <td className="px-4 py-3 text-center">{item.percentage.toFixed(1)}%</td>
                          <td className="px-4 py-3">
                            <div className="bg-gray-200 rounded-full h-4 max-w-xs">
                              <div 
                                className="bg-blue-500 h-4 rounded-full" 
                                style={{ width: `${item.percentage}%` }}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'time' && (
            <>
              <div className="grid grid-cols-1 gap-6">
                {/* กราฟเวลา */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">การกระจายตามช่วงเวลา</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={timeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" label={{ value: 'ช่วงเวลา', position: 'insideBottom', offset: -5 }} />
                      <YAxis label={{ value: 'จำนวนคน', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#10B981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600">เวลาแรกสุด</p>
                      <p className="text-lg font-bold text-blue-600">09:48:52</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-gray-600">เวลาล่าสุด</p>
                      <p className="text-lg font-bold text-green-600">11:50:49</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <p className="text-sm text-gray-600">ช่วงเวลารวม</p>
                      <p className="text-lg font-bold text-purple-600">122 นาที</p>
                    </div>
                  </div>
                </div>

                {/* Word Cloud แบบง่าย */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">💬 คำที่ใช้บ่อยในความคิดเห็น</h2>
                  <div className="flex flex-wrap gap-3 justify-center p-8">
                    {wordData.map((word, idx) => {
                      const size = 16 + word.value * 8;
                      return (
                        <span 
                          key={idx}
                          className="font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                          style={{ fontSize: `${size}px` }}
                        >
                          {word.text}
                        </span>
                      );
                    })}
                    <span className="font-bold text-green-600" style={{ fontSize: '20px' }}>ดีงาม</span>
                    <span className="font-bold text-purple-600" style={{ fontSize: '20px' }}>อร่อย</span>
                    <span className="font-bold text-yellow-600" style={{ fontSize: '22px' }}>สนุก</span>
                    <span className="font-bold text-red-600" style={{ fontSize: '18px' }}>โหด</span>
                    <span className="font-bold text-indigo-600" style={{ fontSize: '20px' }}>เข้าใจ</span>
                    <span className="font-bold text-pink-600" style={{ fontSize: '18px' }}>ใจดี</span>
                  </div>
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700">
                      คำที่ปรากฏบ่อยสุด 3 อันดับแรก: <strong className="text-blue-600">เริ่ด (3 ครั้ง)</strong>, 
                      <strong className="text-green-600"> สนุก (2 ครั้ง)</strong>, 
                      และคำอื่นๆ ที่แสดงความรู้สึกเชิงบวก
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6 text-center">
          <p className="text-gray-600">
            📊 วิเคราะห์จากข้อมูล <strong>32 คน</strong> | 
            ⏰ ช่วงเวลา 09:48 - 11:50 น. | 
            📅 วันที่ 10 มีนาคม 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataAnalysisDashboard;