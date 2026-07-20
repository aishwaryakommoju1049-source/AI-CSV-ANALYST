'use client'

import { Boxes, HardDrive, Layers, Zap, Database, Radio, Cog } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import KPICard from '@/components/KPICARD'

const TECHS = [
  { name: 'Hadoop', icon: Boxes, tag: 'Framework', desc: 'Distributed storage & batch processing across commodity clusters.' },
  { name: 'HDFS', icon: HardDrive, tag: 'Storage', desc: 'Hadoop Distributed File System — fault-tolerant, replicated block storage.' },
  { name: 'MapReduce', icon: Cog, tag: 'Compute', desc: 'Parallel batch model: map → shuffle → reduce over huge datasets.' },
  { name: 'Spark', icon: Zap, tag: 'Engine', desc: 'In-memory engine for batch, streaming, SQL & ML — far faster than MapReduce.' },
  { name: 'Hive', icon: Database, tag: 'SQL', desc: 'SQL-on-Hadoop data warehouse — query big data with HiveQL.' },
  { name: 'Kafka', icon: Radio, tag: 'Streaming', desc: 'Distributed event streaming platform for real-time data pipelines.' },
]

export default function BigDataPage() {
  return (
    <div>
      <PageHeader title="Big Data Technologies" subtitle="Scale your data pipelines beyond a single machine — process and stream data across clusters." />

      <div className="flex flex-wrap gap-4 mb-6">
        <KPICard title="Technologies" value="6" icon={Boxes} hint="cluster-ready" />
        <KPICard title="Batch Engines" value="3" icon={Layers} hint="Hadoop · MapReduce · Spark" />
        <KPICard title="Streaming" value="1" icon={Radio} hint="Kafka" />
        <KPICard title="SQL Layer" value="1" icon={Database} hint="Hive" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TECHS.map((t) => (
          <div key={t.name} className="glass card-hover rounded-2xl p-5 flex flex-col h-full">
            <div className="flex items-center justify-between mb-3">
              <div className="w-11 h-11 rounded-xl btn-grad grid place-items-center">
                <t.icon size={20} />
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--brand)]/15 text-[var(--brand)]">{t.tag}</span>
            </div>
            <p className="font-semibold">{t.name}</p>
            <p className="text-muted text-sm mt-1 flex-1">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
