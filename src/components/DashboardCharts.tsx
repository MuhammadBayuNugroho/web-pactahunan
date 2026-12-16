"use client";

import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import { SpItem, MakestaItem, analyzeSpLegality } from "@/lib/api/client";

const memberGrowthData = [
  { year: "2022", kader: 480 },
  { year: "2023", kader: 690 },
  { year: "2024", kader: 890 },
  { year: "2025", kader: 1120 },
  { year: "2026", kader: 1250 },
];

const tooltipStyle = {
  background: "#FFFFFF",
  border: "1px solid #E2E8F0",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
  fontSize: "12px",
};

export const MemberGrowthChart: React.FC<{ totalKader?: number }> = ({ totalKader }) => {
  const data = useMemo(() => {
    if (!totalKader || totalKader <= 0) return memberGrowthData;
    return memberGrowthData.map((d, idx) =>
      idx === memberGrowthData.length - 1 ? { ...d, kader: totalKader } : d
    );
  }, [totalKader]);

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorKader" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6D28D9" stopOpacity={0.16} />
              <stop offset="95%" stopColor="#6D28D9" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="year" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="kader"
            name="Total Kader"
            stroke="#6D28D9"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorKader)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const SpStatusChart: React.FC<{ spList?: SpItem[] }> = ({ spList }) => {
  const spStatusData = useMemo(() => {
    if (!spList || spList.length === 0) {
      return [
        { name: "Aktif (Aman)", value: 16, color: "#10B981" },
        { name: "Kritis (< 3 Bln)", value: 4, color: "#F59E0B" },
        { name: "Habis Berlaku", value: 4, color: "#EF4444" },
      ];
    }

    let aman = 0;
    let kritis = 0;
    let habis = 0;
    spList.forEach((item) => {
      const { cluster } = analyzeSpLegality(item.expiryDate);
      if (cluster === "aman") aman += 1;
      else if (cluster === "kritis") kritis += 1;
      else habis += 1;
    });

    return [
      { name: "Aktif (Aman)", value: aman, color: "#10B981" },
      { name: "Kritis (< 3 Bln)", value: kritis, color: "#F59E0B" },
      { name: "Habis Berlaku", value: habis, color: "#EF4444" },
    ];
  }, [spList]);

  return (
    <div className="w-full h-64 flex flex-col justify-between items-center">
      <div className="w-full h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={spStatusData}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
            >
              {spStatusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-600">
        {spStatusData.map((d) => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></span>
            <span>
              {d.name} ({d.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ActivityChart: React.FC<{ makestaList?: MakestaItem[] }> = ({ makestaList }) => {
  const chartData = useMemo(() => {
    if (!makestaList || makestaList.length === 0) {
      return [
        { name: "Mantingan", peserta: 35 },
        { name: "Hasyim Asy'ari", peserta: 48 },
        { name: "Senenan", peserta: 30 },
        { name: "Tegalsambi", peserta: 42 },
      ];
    }

    return makestaList.slice(0, 8).map((m) => ({
      name: m.penyelenggara.replace(/^(PR|PK)\s+(Desa\s+|IPNU\s+IPPNU\s+)?/i, ""),
      peserta: m.peserta || 0,
    }));
  }, [makestaList]);

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="peserta" name="Peserta Makesta" radius={[6, 6, 0, 0]}>
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#6D28D9" : "#10B981"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
