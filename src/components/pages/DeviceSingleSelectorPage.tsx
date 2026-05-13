'use client';

import { useState } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';

const pageTabs = [
  { value: 'demo', label: '体验 DEMO', disabled: true },
  { value: 'design-guide', label: '设计指南' },
  { value: 'comparison', label: '优势对比', disabled: true },
];

// 设计指南内容
function DesignGuideContent() {
  return (
    <div className="max-w-[960px] mx-auto py-6 px-8">
      {/* 一、组件描述 */}
      <section className="mb-10">
        <h2 className="text-[16px] font-semibold text-[#2F3540] mb-4">一、组件描述</h2>
        <p className="text-[13px] text-[#6F7785] leading-[21px] mb-3">
          在选择设备时，即使是单选场景，往往因为设备选择需要参考的分组结构、字段信息等较为丰富，需要一种合适的组件来让用户快速定位到所需设备；
        </p>
        <p className="text-[13px] text-[#6F7785] leading-[21px] mb-2">
          鉴于使用场景需要，我们定义两种分类：
        </p>
        <div className="pl-4 space-y-2">
          <p className="text-[13px] text-[#6F7785] leading-[21px]">
            1) 下拉框类：适用于总览视图切换，通过下拉框快速查找和选中目标设备。
          </p>
          <p className="text-[13px] text-[#6F7785] leading-[21px]">
            2) 配置面板类：适用于表单编辑，通常需要更丰富的信息和筛选操作，可通过直接展示、选择框触发弹窗的方式来配置。
          </p>
        </div>
      </section>

      {/* 二、设备单选（下拉框类） */}
      <section className="mb-10">
        <h2 className="text-[16px] font-semibold text-[#2F3540] mb-4">二、设备单选（下拉框类）</h2>
        <p className="text-[13px] text-[#6F7785] leading-[21px] mb-6">
          适用于总览视图切换，通过下拉框快速查找和选中目标设备。
        </p>

        {/* 下拉框示例图 */}
        <div className="border border-[#D3D7DE] rounded-[2px] p-4 mb-6 bg-[#F7F9FC]">
          <div className="mb-3">
            <div className="inline-flex items-center border border-[#D3D7DE] rounded-[2px] bg-white px-3 py-1.5 text-[13px] text-[#2F3540]">
              当前设备 192.168.1.1
              <svg className="ml-2 w-3 h-3" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="#6F7785" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
          <div className="border border-[#D3D7DE] rounded-[2px] bg-white overflow-hidden">
            {/* 搜索栏 */}
            <div className="flex items-center border-b border-[#EDF1F7] px-3 py-2">
              <svg className="w-3.5 h-3.5 text-[#6F7785] mr-2" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/><path d="M9.5 9.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <span className="text-[12px] text-[#B0B6C0]">搜索设备名称/分组</span>
            </div>
            {/* 左树+右列表 */}
            <div className="flex min-h-[200px]">
              {/* 左树 */}
              <div className="w-[180px] border-r border-[#EDF1F7] p-2 text-[12px] text-[#2F3540]">
                <div className="flex items-center py-1 cursor-default">
                  <span className="text-[#6F7785] mr-1">−</span>
                  <span className="mr-1">📁</span>
                  <span>/</span>
                </div>
                <div className="pl-4">
                  <div className="flex items-center py-1 cursor-default">
                    <span className="mr-1">📁</span>
                    <span>未分类组</span>
                  </div>
                  <div className="flex items-center py-1 cursor-default">
                    <span className="mr-1">📁</span>
                    <span>上海组</span>
                  </div>
                  <div className="flex items-center py-1 cursor-default">
                    <span className="text-[#6F7785] mr-1">−</span>
                    <span className="mr-1">📁</span>
                    <span className="text-[#1C6EFF]">广东组</span>
                  </div>
                  <div className="pl-4">
                    <div className="flex items-center py-1 cursor-default">
                      <span className="mr-1">📁</span>
                      <span>广州办事处</span>
                    </div>
                    <div className="flex items-center py-1 cursor-default">
                      <span className="mr-1">📁</span>
                      <span>深圳办事处</span>
                    </div>
                    <div className="flex items-center py-1 cursor-default">
                      <span className="mr-1">📁</span>
                      <span>东莞办事处</span>
                    </div>
                  </div>
                  <div className="flex items-center py-1 cursor-default">
                    <span className="mr-1">📁</span>
                    <span>广西组</span>
                  </div>
                </div>
              </div>
              {/* 右列表 */}
              <div className="flex-1 p-2">
                <div className="grid grid-cols-[auto_1fr_auto_auto] gap-x-3 text-[12px]">
                  <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]"></div>
                  <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">设备名称</div>
                  <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">接入状态</div>
                  <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">所属分组</div>
                  {/* 选中行 */}
                  <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#1C6EFF] bg-[#1C6EFF] relative"><span className="absolute inset-0.5 bg-white rounded-full"></span></span></div>
                  <div className="py-1.5 text-[#2F3540]">gz-device-1</div>
                  <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                  <div className="py-1.5 text-[#6F7785]">/未分类组</div>
                  {/* 未选中行 */}
                  <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                  <div className="py-1.5 text-[#2F3540]">gz-device-2</div>
                  <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                  <div className="py-1.5 text-[#6F7785]">/未分类组</div>
                  <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                  <div className="py-1.5 text-[#2F3540]">gz-device-3</div>
                  <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                  <div className="py-1.5 text-[#6F7785]">/上海组</div>
                  <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                  <div className="py-1.5 text-[#2F3540]">gz-device-4</div>
                  <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                  <div className="py-1.5 text-[#6F7785]">/广东组</div>
                  <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                  <div className="py-1.5 text-[#2F3540]">gz-device-5</div>
                  <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#6F7785] mr-1"></span><span className="text-[#6F7785]">离线</span></div>
                  <div className="py-1.5 text-[#6F7785]">/广东组/广州办事处</div>
                  <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                  <div className="py-1.5 text-[#2F3540]">gz-device-7</div>
                  <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#6F7785] mr-1"></span><span className="text-[#6F7785]">离线</span></div>
                  <div className="py-1.5 text-[#6F7785]">/广东组/深圳办事处</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 子规则说明 */}
        <div className="space-y-4 mb-6">
          <div>
            <h3 className="text-[13px] font-semibold text-[#2F3540] mb-1">① 内容区只展示设备，不展示组</h3>
            <p className="text-[12px] text-[#6F7785] pl-4">因为只做单选，所以不支持选组</p>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-[#2F3540] mb-1">② 单选逻辑</h3>
            <div className="pl-4 text-[12px] text-[#6F7785] space-y-1">
              <p>若当前未选中对象：左树定位到&quot;全部设备&quot;；在右侧点击&quot;整行&quot;都能选中设备，选中后下拉框自动关闭；</p>
              <p>若当前已选中对象（通常视图切换类都会有默认对象）：展开后默认定位到当前已选对象。</p>
            </div>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-[#2F3540] mb-2">③ 内容区字段</h3>
            <div className="pl-4 space-y-3">
              {/* 通用字段 */}
              <div>
                <p className="text-[12px] text-[#6F7785] mb-2 font-medium">通用字段</p>
                <div className="border border-[#D3D7DE] rounded-[2px] overflow-hidden">
                  <table className="w-full text-[12px]">
                    <thead>
                      <tr className="bg-[#F7F9FC]">
                        <th className="w-8 py-1.5 text-center"></th>
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2">设备名称</th>
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2 w-20">接入状态</th>
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2">所属分组</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#2F3540]">
                      <tr><td className="py-1.5 text-center"><span className="inline-block w-3 h-3 rounded-full border-2 border-[#D3D7DE]"></span></td><td className="px-2">gz-device-1</td><td className="px-2"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span>在线</td><td className="px-2 text-[#6F7785]">/未分类组</td></tr>
                      <tr className="bg-[#EDF1F7]"><td className="py-1.5 text-center"><span className="inline-block w-3 h-3 rounded-full border-2 border-[#1C6EFF] bg-[#1C6EFF] relative"><span className="absolute inset-0.5 bg-white rounded-full"></span></span></td><td className="px-2">gz-device-1</td><td className="px-2"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span>在线</td><td className="px-2 text-[#6F7785]">/上海组</td></tr>
                      <tr><td className="py-1.5 text-center"><span className="inline-block w-3 h-3 rounded-full border-2 border-[#D3D7DE]"></span></td><td className="px-2">gz-device-1</td><td className="px-2"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span>在线</td><td className="px-2 text-[#6F7785]">/广东组</td></tr>
                      <tr><td className="py-1.5 text-center"><span className="inline-block w-3 h-3 rounded-full border-2 border-[#D3D7DE]"></span></td><td className="px-2">gz-device-1</td><td className="px-2"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span>在线</td><td className="px-2 text-[#6F7785]">/广东组/广州办事处</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              {/* 按需添加 */}
              <div>
                <p className="text-[12px] text-[#6F7785] mb-2 font-medium">按需添加</p>
                <div className="border border-[#D3D7DE] rounded-[2px] overflow-hidden">
                  <table className="w-full text-[12px]">
                    <thead>
                      <tr className="bg-[#F7F9FC]">
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2">型号</th>
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2">版本号</th>
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2">SN码</th>
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2">网关ID</th>
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2 w-16">时延 <span className="text-[#B0B6C0]">↕</span></th>
                        <th className="py-1.5 text-left text-[#6F7785] font-medium px-2 w-16">丢包 <span className="text-[#B0B6C0]">↕</span></th>
                      </tr>
                    </thead>
                    <tbody className="text-[#2F3540]">
                      <tr><td className="py-1 px-2">AF-2000</td><td className="py-1 px-2">8.0.92.523</td><td className="py-1 px-2">1234567</td><td className="py-1 px-2">1Q2W3E4R</td><td className="py-1 px-2 text-[#CF171D]">455ms</td><td className="py-1 px-2 text-[#CF171D]">0.3%</td></tr>
                      <tr className="bg-[#EDF1F7]"><td className="py-1 px-2">AF-2000</td><td className="py-1 px-2">8.0.92.523</td><td className="py-1 px-2">1234567</td><td className="py-1 px-2">1234567</td><td className="py-1 px-2 text-[#CF171D]">233ms</td><td className="py-1 px-2 text-[#CF171D]">0.3%</td></tr>
                      <tr><td className="py-1 px-2">AF-2000</td><td className="py-1 px-2">8.0.92.523</td><td className="py-1 px-2">1234567</td><td className="py-1 px-2">1234567</td><td className="py-1 px-2">133ms</td><td className="py-1 px-2">4%</td></tr>
                      <tr className="bg-[#EDF1F7]"><td className="py-1 px-2">AF-2000</td><td className="py-1 px-2">8.0.92.523</td><td className="py-1 px-2">1234567</td><td className="py-1 px-2">1234567</td><td className="py-1 px-2">23ms</td><td className="py-1 px-2">4%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 三、设备单选（配置面板类） */}
      <section className="mb-10">
        <h2 className="text-[16px] font-semibold text-[#2F3540] mb-4">三、设备单选（配置面板类）</h2>
        <p className="text-[13px] text-[#6F7785] leading-[21px] mb-6">
          适用于表单编辑，通常需要更丰富的信息和筛选操作，可通过平铺展示、选择框触发弹窗的方式来配置。
        </p>

        {/* 1) 选择框触发弹窗 */}
        <div className="mb-8">
          <h3 className="text-[14px] font-semibold text-[#2F3540] mb-4">1) 选择框触发弹窗</h3>

          {/* 触发区域示意 */}
          <div className="border border-[#D3D7DE] rounded-[2px] p-6 bg-[#F7F9FC] mb-4">
            <div className="max-w-[400px] mb-4">
              <label className="text-[12px] text-[#6F7785] mb-1 block">设备</label>
              <div className="flex items-center border border-[#D3D7DE] rounded-[2px] bg-white px-3 py-1.5 text-[13px] text-[#B0B6C0]">
                请选择
                <svg className="ml-auto w-3 h-3" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="#6F7785" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>

            {/* 弹窗示意 */}
            <div className="border border-[#D3D7DE] rounded-[2px] bg-white shadow-[0_4px_16px_rgba(30,35,43,0.14)] max-w-[560px]">
              {/* 弹窗头部 */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#EDF1F7]">
                <span className="text-[14px] font-semibold text-[#2F3540]">选择设备</span>
                <span className="text-[#6F7785] cursor-pointer text-[16px]">×</span>
              </div>
              {/* 搜索栏 */}
              <div className="flex items-center border-b border-[#EDF1F7] px-3 py-2">
                <svg className="w-3.5 h-3.5 text-[#6F7785] mr-2" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/><path d="M9.5 9.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                <span className="text-[12px] text-[#B0B6C0]">搜索设备名称/分组</span>
              </div>
              {/* 左树+右列表 */}
              <div className="flex min-h-[180px]">
                <div className="w-[160px] border-r border-[#EDF1F7] p-2 text-[12px] text-[#2F3540]">
                  <div className="flex items-center py-1"><span className="text-[#6F7785] mr-1">−</span><span className="mr-1">📁</span>/</div>
                  <div className="pl-4">
                    <div className="flex items-center py-1"><span className="mr-1">📁</span>未分类组</div>
                    <div className="flex items-center py-1"><span className="mr-1">📁</span>上海组</div>
                    <div className="flex items-center py-1"><span className="text-[#6F7785] mr-1">−</span><span className="mr-1">📁</span><span className="text-[#1C6EFF]">广东组</span></div>
                    <div className="pl-4">
                      <div className="flex items-center py-1"><span className="mr-1">📁</span>广州办事处</div>
                      <div className="flex items-center py-1"><span className="text-[#6F7785] mr-1">−</span><span className="mr-1">📁</span>深圳办事处</div>
                      <div className="pl-4"><div className="flex items-center py-1"><span className="mr-1">📁</span>东莞办事处</div></div>
                    </div>
                    <div className="flex items-center py-1"><span className="mr-1">📁</span>广西组</div>
                  </div>
                </div>
                <div className="flex-1 p-2">
                  <div className="grid grid-cols-[auto_1fr_auto_auto] gap-x-3 text-[12px]">
                    <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]"></div>
                    <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">设备名称</div>
                    <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">接入状态</div>
                    <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">所属分组</div>
                    <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#1C6EFF] bg-[#1C6EFF] relative"><span className="absolute inset-0.5 bg-white rounded-full"></span></span></div>
                    <div className="py-1.5 text-[#2F3540]">gz-device-1</div>
                    <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                    <div className="py-1.5 text-[#6F7785]">/未分类组</div>
                    <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                    <div className="py-1.5 text-[#2F3540]">gz-device-2</div>
                    <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                    <div className="py-1.5 text-[#6F7785]">/未分类组</div>
                    <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                    <div className="py-1.5 text-[#2F3540]">gz-device-3</div>
                    <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                    <div className="py-1.5 text-[#6F7785]">/上海组</div>
                  </div>
                </div>
              </div>
              {/* 弹窗底部 */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-[#EDF1F7]">
                <span className="text-[12px] text-[#6F7785] flex items-center gap-1 cursor-pointer">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/><path d="M7 5v3M7 9.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                  设备列表
                </span>
                <div className="flex gap-2">
                  <button className="px-4 py-1 text-[12px] text-[#2F3540] border border-[#D3D7DE] rounded-[2px] bg-white">取消</button>
                  <button className="px-4 py-1 text-[12px] text-white bg-[#1C6EFF] rounded-[2px]">确定</button>
                </div>
              </div>
            </div>

            {/* 选中后状态 */}
            <div className="max-w-[400px] mt-4">
              <label className="text-[12px] text-[#6F7785] mb-1 block">设备</label>
              <div className="flex items-center border border-[#1C6EFF] rounded-[2px] bg-white px-3 py-1.5 text-[13px] text-[#2F3540]">
                192.168.1.1
                <svg className="ml-auto w-3 h-3" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="#6F7785" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* 2) 平铺展示 */}
        <div className="mb-8">
          <h3 className="text-[14px] font-semibold text-[#2F3540] mb-4">2) 平铺展示</h3>

          <div className="border border-[#D3D7DE] rounded-[2px] p-4 bg-[#F7F9FC]">
            {/* 基础信息 */}
            <div className="mb-6">
              <h4 className="text-[13px] font-semibold text-[#2F3540] mb-3">基础信息</h4>
              <div className="space-y-3 max-w-[400px]">
                <div>
                  <label className="text-[12px] text-[#6F7785] mb-1 block">名称</label>
                  <div className="border border-[#D3D7DE] rounded-[2px] bg-white px-3 py-1.5 text-[12px] text-[#B0B6C0]">请输入</div>
                </div>
                <div>
                  <label className="text-[12px] text-[#6F7785] mb-1 block">描述</label>
                  <div className="border border-[#D3D7DE] rounded-[2px] bg-white px-3 py-1.5 text-[12px] text-[#B0B6C0]">请输入</div>
                </div>
              </div>
            </div>

            {/* 选择对象 */}
            <div>
              <h4 className="text-[13px] font-semibold text-[#2F3540] mb-3">选择对象</h4>
              <div className="border border-[#D3D7DE] rounded-[2px] bg-white overflow-hidden">
                {/* 搜索栏 */}
                <div className="flex items-center border-b border-[#EDF1F7] px-3 py-2">
                  <svg className="w-3.5 h-3.5 text-[#6F7785] mr-2" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/><path d="M9.5 9.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  <span className="text-[12px] text-[#B0B6C0]">搜索设备名称/分组</span>
                </div>
                {/* 左树+右列表 */}
                <div className="flex min-h-[180px]">
                  <div className="w-[180px] border-r border-[#EDF1F7] p-2 text-[12px] text-[#2F3540]">
                    <div className="flex items-center py-1"><span className="text-[#6F7785] mr-1">−</span><span className="mr-1">📁</span>/</div>
                    <div className="pl-4">
                      <div className="flex items-center py-1"><span className="mr-1">📁</span>未分类组</div>
                      <div className="flex items-center py-1"><span className="mr-1">📁</span>上海组</div>
                      <div className="flex items-center py-1"><span className="text-[#6F7785] mr-1">−</span><span className="mr-1">📁</span><span className="text-[#1C6EFF]">广东组</span></div>
                      <div className="pl-4">
                        <div className="flex items-center py-1"><span className="mr-1">📁</span>广州办事处</div>
                        <div className="flex items-center py-1"><span className="text-[#6F7785] mr-1">−</span><span className="mr-1">📁</span>深圳办事处</div>
                        <div className="pl-4"><div className="flex items-center py-1"><span className="mr-1">📁</span>东莞办事处</div></div>
                      </div>
                      <div className="flex items-center py-1"><span className="mr-1">📁</span>广西组</div>
                    </div>
                  </div>
                  <div className="flex-1 p-2">
                    <div className="grid grid-cols-[auto_1fr_auto_auto] gap-x-3 text-[12px]">
                      <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]"></div>
                      <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">设备名称</div>
                      <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">接入状态</div>
                      <div className="font-medium text-[#6F7785] pb-1.5 border-b border-[#EDF1F7]">所属分组</div>
                      <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#1C6EFF] bg-[#1C6EFF] relative"><span className="absolute inset-0.5 bg-white rounded-full"></span></span></div>
                      <div className="py-1.5 text-[#2F3540]">gz-device-1</div>
                      <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                      <div className="py-1.5 text-[#6F7785]">/未分类组</div>
                      <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                      <div className="py-1.5 text-[#2F3540]">gz-device-2</div>
                      <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                      <div className="py-1.5 text-[#6F7785]">/未分类组</div>
                      <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                      <div className="py-1.5 text-[#2F3540]">gz-device-3</div>
                      <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                      <div className="py-1.5 text-[#6F7785]">/上海组</div>
                      <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                      <div className="py-1.5 text-[#2F3540]">gz-device-4</div>
                      <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#12A679] mr-1"></span><span className="text-[#12A679]">在线</span></div>
                      <div className="py-1.5 text-[#6F7785]">/广东组</div>
                      <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                      <div className="py-1.5 text-[#2F3540]">gz-device-5</div>
                      <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#6F7785] mr-1"></span><span className="text-[#6F7785]">离线</span></div>
                      <div className="py-1.5 text-[#6F7785]">/广东组/广州办事处</div>
                      <div className="py-1.5"><span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-[#D3D7DE]"></span></div>
                      <div className="py-1.5 text-[#2F3540]">gz-device-7</div>
                      <div className="py-1.5"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#6F7785] mr-1"></span><span className="text-[#6F7785]">离线</span></div>
                      <div className="py-1.5 text-[#6F7785]">/广东组/深圳办事处</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function DeviceSingleSelectorPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  const isLoading = useTabLoading(activeTab);

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white rounded-[2px] flex-1 overflow-auto h-full">
        <PageHeader
          title="设备选择器（单选）"
          description="在单选设备的场景下，因为往往需要结合分组结构来精准定位设备，所以需要定义组件样式"
          tabs={pageTabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <div className="p-4">
          {isLoading ? (
            <ContentLoading />
          ) : (
            <>
              {activeTab === 'design-guide' && <DesignGuideContent />}
              {activeTab === 'demo' && (
                <div>
                  <div className="text-sm text-[#6F7785]">设备选择器（单选）- 体验DEMO内容待补充</div>
                </div>
              )}
              {activeTab === 'comparison' && (
                <div>
                  <div className="text-sm text-[#6F7785]">设备选择器（单选）- 优势对比内容待补充</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
