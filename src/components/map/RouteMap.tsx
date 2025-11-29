import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, Popup, useMap } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { nodes, edges, type RouteEdge, type RouteNode } from '@/data/routes';
import { cn } from '@/lib/utils';
import 'leaflet/dist/leaflet.css';

interface RouteMapProps {
  selectedRoute?: string[];
  highlightedEdge?: string;
  onNodeClick?: (node: RouteNode) => void;
  onEdgeClick?: (edge: RouteEdge) => void;
  className?: string;
}

// Color based on risk score
const getRiskColor = (risk: number) => {
  if (risk < 20) return '#22c55e'; // success green
  if (risk < 40) return '#eab308'; // warning yellow
  if (risk < 60) return '#f97316'; // orange
  return '#ef4444'; // risk red
};

// Line weight based on volume
const getLineWeight = (volume: number) => {
  return Math.min(Math.max(volume / 500, 2), 8);
};

const AnimatedRoute = ({ positions, color, weight }: { positions: [number, number][]; color: string; weight: number }) => {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => (p + 0.02) % 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Polyline
        positions={positions}
        pathOptions={{
          color: color,
          weight: weight,
          opacity: 0.3,
          dashArray: '10, 10',
        }}
      />
      <Polyline
        positions={positions}
        pathOptions={{
          color: color,
          weight: weight + 2,
          opacity: 0.8,
        }}
      />
    </>
  );
};

const MapController = ({ selectedRoute }: { selectedRoute?: string[] }) => {
  const map = useMap();
  
  useEffect(() => {
    if (selectedRoute && selectedRoute.length > 0) {
      const routeNodes = selectedRoute.map(id => nodes.find(n => n.id === id)).filter(Boolean);
      if (routeNodes.length > 0) {
        const bounds = routeNodes.map(n => [n!.lat, n!.lng] as [number, number]);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 4 });
      }
    }
  }, [selectedRoute, map]);
  
  return null;
};

export const RouteMap = ({ 
  selectedRoute, 
  highlightedEdge, 
  onNodeClick, 
  onEdgeClick,
  className 
}: RouteMapProps) => {
  const [hoveredEdge, setHoveredEdge] = useState<RouteEdge | null>(null);

  // Get positions for an edge
  const getEdgePositions = (edge: RouteEdge): [number, number][] => {
    const fromNode = nodes.find(n => n.id === edge.from);
    const toNode = nodes.find(n => n.id === edge.to);
    if (!fromNode || !toNode) return [];
    return [[fromNode.lat, fromNode.lng], [toNode.lat, toNode.lng]];
  };

  // Filter edges based on selected route
  const visibleEdges = selectedRoute && selectedRoute.length > 1
    ? edges.filter(e => {
        for (let i = 0; i < selectedRoute.length - 1; i++) {
          if (e.from === selectedRoute[i] && e.to === selectedRoute[i + 1]) return true;
        }
        return false;
      })
    : edges;

  return (
    <div className={cn("relative rounded-xl overflow-hidden", className)}>
      <MapContainer
        center={[30, 20]}
        zoom={2}
        className="h-full w-full"
        style={{ background: 'hsl(222 47% 6%)' }}
        zoomControl={true}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        <MapController selectedRoute={selectedRoute} />

        {/* Draw edges */}
        {visibleEdges.map((edge) => {
          const positions = getEdgePositions(edge);
          if (positions.length === 0) return null;
          
          const isHighlighted = highlightedEdge === edge.id || 
            (selectedRoute && selectedRoute.includes(edge.from) && selectedRoute.includes(edge.to));
          
          return (
            <Polyline
              key={edge.id}
              positions={positions}
              pathOptions={{
                color: getRiskColor(edge.riskScore),
                weight: isHighlighted ? getLineWeight(edge.volume) + 2 : getLineWeight(edge.volume),
                opacity: isHighlighted ? 1 : 0.5,
                dashArray: edge.type === 'offshore' ? '10, 5' : undefined,
              }}
              eventHandlers={{
                click: () => onEdgeClick?.(edge),
                mouseover: () => setHoveredEdge(edge),
                mouseout: () => setHoveredEdge(null),
              }}
            >
              <Popup className="route-popup">
                <div className="p-2 space-y-2 min-w-[200px]">
                  <div className="font-semibold text-foreground">
                    {edge.from} → {edge.to}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-muted-foreground">Risk:</span>
                      <span className={cn(
                        "ml-1 font-medium",
                        edge.riskScore < 30 ? "text-success" : edge.riskScore < 60 ? "text-warning" : "text-risk"
                      )}>
                        {edge.riskScore}%
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Cost:</span>
                      <span className="ml-1 font-medium text-foreground">{edge.cost} bps</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Time:</span>
                      <span className="ml-1 font-medium text-foreground">{edge.time}d</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <span className="ml-1 font-medium text-foreground capitalize">{edge.type}</span>
                    </div>
                  </div>
                  {edge.treatyBenefit && (
                    <div className="text-xs text-success">✓ Treaty benefits available</div>
                  )}
                </div>
              </Popup>
            </Polyline>
          );
        })}

        {/* Draw nodes */}
        {nodes.map((node) => {
          const isInRoute = selectedRoute?.includes(node.id);
          const nodeSize = isInRoute ? 12 : 8;
          
          return (
            <CircleMarker
              key={node.id}
              center={[node.lat, node.lng]}
              radius={nodeSize}
              pathOptions={{
                fillColor: isInRoute ? '#14b8a6' : '#64748b',
                fillOpacity: isInRoute ? 1 : 0.7,
                color: isInRoute ? '#0d9488' : '#475569',
                weight: 2,
              }}
              eventHandlers={{
                click: () => onNodeClick?.(node),
              }}
            >
              <Popup>
                <div className="p-2">
                  <div className="font-semibold text-foreground">{node.name}</div>
                  <div className="text-xs text-muted-foreground capitalize">{node.type}</div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* Hover tooltip */}
      <AnimatePresence>
        {hoveredEdge && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 left-4 glass rounded-xl p-4 max-w-xs"
          >
            <div className="font-semibold text-sm mb-2">
              {hoveredEdge.from} → {hoveredEdge.to}
            </div>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div>
                <div className="text-muted-foreground">Risk</div>
                <div className={cn(
                  "font-bold text-lg",
                  hoveredEdge.riskScore < 30 ? "text-success" : 
                  hoveredEdge.riskScore < 60 ? "text-warning" : "text-risk"
                )}>
                  {hoveredEdge.riskScore}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Cost</div>
                <div className="font-bold text-lg text-foreground">{hoveredEdge.cost}</div>
                <div className="text-muted-foreground">bps</div>
              </div>
              <div>
                <div className="text-muted-foreground">Time</div>
                <div className="font-bold text-lg text-foreground">{hoveredEdge.time}</div>
                <div className="text-muted-foreground">days</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute top-4 right-4 glass rounded-xl p-3 space-y-2">
        <div className="text-xs font-medium text-foreground mb-2">Risk Level</div>
        <div className="space-y-1">
          {[
            { color: '#22c55e', label: 'Low (<20%)' },
            { color: '#eab308', label: 'Medium (20-40%)' },
            { color: '#f97316', label: 'High (40-60%)' },
            { color: '#ef4444', label: 'Critical (>60%)' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-xs">
              <div className="w-4 h-1 rounded" style={{ backgroundColor: item.color }} />
              <span className="text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
