import React, { useRef, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import * as d3 from 'd3';
import { PhotoData } from '../types';
import { Button } from './ui/Button';
import { X } from 'lucide-react';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  photos: PhotoData[];
}

export const StatsModal: React.FC<StatsModalProps> = ({ isOpen, onClose, photos }) => {
  const d3Container = useRef<SVGSVGElement>(null);

  // Prepare data for Recharts
  const filterCounts = photos.reduce((acc, photo) => {
    acc[photo.filterId] = (acc[photo.filterId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(filterCounts).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value
  }));

  const COLORS = ['#eaa2a2', '#8884d8', '#82ca9d', '#ffc658', '#d4bbb1', '#2d2a2a'];

  // D3 Visualization: A simple activity timeline (dots on a line)
  useEffect(() => {
    if (isOpen && d3Container.current && photos.length > 0) {
      const svg = d3.select(d3Container.current);
      svg.selectAll("*").remove();

      const width = 400;
      const height = 100;
      const margin = { top: 20, right: 20, bottom: 20, left: 20 };

      const timestamps = photos.map(p => p.timestamp);
      const minTime = d3.min(timestamps) || Date.now();
      const maxTime = d3.max(timestamps) || Date.now();

      const xScale = d3.scaleTime()
        .domain([minTime, maxTime])
        .range([margin.left, width - margin.right]);

      // Draw axis line
      svg.append("line")
        .attr("x1", margin.left)
        .attr("y1", height / 2)
        .attr("x2", width - margin.right)
        .attr("y2", height / 2)
        .attr("stroke", "#2d2a2a")
        .attr("stroke-width", 2);

      // Draw circles for photos
      svg.selectAll("circle")
        .data(photos)
        .enter()
        .append("circle")
        .attr("cx", d => xScale(d.timestamp))
        .attr("cy", height / 2)
        .attr("r", 5)
        .attr("fill", "#eaa2a2")
        .attr("stroke", "#fff")
        .attr("stroke-width", 1)
        .on("mouseover", function() {
           d3.select(this).transition().duration(200).attr("r", 8);
        })
        .on("mouseout", function() {
           d3.select(this).transition().duration(200).attr("r", 5);
        });
        
      svg.append("text")
         .attr("x", width / 2)
         .attr("y", height - 5)
         .attr("text-anchor", "middle")
         .style("font-family", "Caveat")
         .text("Session Timeline");
    }
  }, [isOpen, photos]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black">
          <X />
        </button>
        
        <h2 className="text-3xl font-hand font-bold text-center mb-6">Film Usage Stats</h2>

        <div className="mb-8">
          <h3 className="text-xl font-hand mb-2">Photos by Filter</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{fontFamily: 'Caveat', fontSize: 14}} stroke="#2d2a2a"/>
                <YAxis tick={{fontFamily: 'Caveat', fontSize: 14}} stroke="#2d2a2a" allowDecimals={false} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{borderRadius: '12px', fontFamily: 'Inter'}}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {photos.length > 1 && (
          <div className="flex flex-col items-center">
             <h3 className="text-xl font-hand mb-2">Capture Timeline (D3)</h3>
             <svg ref={d3Container} width={400} height={100} className="bg-gray-50 rounded-xl border border-gray-200" />
          </div>
        )}
        
        <div className="mt-6 text-center">
          <p className="text-gray-500 font-hand text-xl">Total Memories: {photos.length}</p>
        </div>
      </div>
    </div>
  );
};