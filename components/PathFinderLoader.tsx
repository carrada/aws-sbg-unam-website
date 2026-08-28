"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GRID_SIZE = 16;
const MIN_DISTANCE = 8;
const SCAN_DELAY_MS = 12;
const PATH_DELAY_MS = 18;
const PAUSE_MS = 1500;

interface PathFinderLoaderProps {
  loop?: boolean;
  pauseMs?: number;
  onCycleComplete?: () => void;
  className?: string;
}

type CellState = "empty" | "start" | "end" | "scanned" | "path";

interface Point {
  x: number;
  y: number;
}

interface PathResult {
  scanOrder: Point[];
  path: Point[];
}

const keyOf = (p: Point) => `${p.x},${p.y}`;

const neighbors = (p: Point): Point[] =>
  [
    { x: p.x - 1, y: p.y },
    { x: p.x + 1, y: p.y },
    { x: p.x, y: p.y - 1 },
    { x: p.x, y: p.y + 1 },
  ].filter(
    (n) => n.x >= 0 && n.x < GRID_SIZE && n.y >= 0 && n.y < GRID_SIZE
  );

const manhattan = (a: Point, b: Point) =>
  Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

const randomPoint = (): Point => ({
  x: Math.floor(Math.random() * GRID_SIZE),
  y: Math.floor(Math.random() * GRID_SIZE),
});

const spawnPoints = (): { start: Point; end: Point } => {
  for (let i = 0; i < 50; i++) {
    const start = randomPoint();
    const end = randomPoint();
    if (
      (start.x !== end.x || start.y !== end.y) &&
      manhattan(start, end) >= MIN_DISTANCE
    ) {
      return { start, end };
    }
  }
  return { start: { x: 1, y: 1 }, end: { x: GRID_SIZE - 2, y: GRID_SIZE - 2 } };
};

const bfs = (start: Point, end: Point): PathResult | null => {
  const queue: Point[] = [start];
  const visited = new Set<string>([keyOf(start)]);
  const parent = new Map<string, Point>();
  const scanOrder: Point[] = [start];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.x === end.x && current.y === end.y) break;

    for (const next of neighbors(current)) {
      const key = keyOf(next);
      if (visited.has(key)) continue;
      visited.add(key);
      parent.set(key, current);
      queue.push(next);
      scanOrder.push(next);
    }
  }

  if (!visited.has(keyOf(end))) return null;

  const path: Point[] = [];
  let current: Point | undefined = end;
  while (current) {
    path.unshift(current);
    current = parent.get(keyOf(current));
  }

  return { scanOrder, path };
};

const createEmptyGrid = (): CellState[][] =>
  Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, (): CellState => "empty")
  );

const cellClassName = (state: CellState): string => {
  const base =
    "aspect-square border border-neutral-900/50 transition-colors duration-200 ease-out";

  switch (state) {
    case "start":
      return `${base} bg-[#ff57ea]`;
    case "end":
      return `${base} bg-[#03e582]`;
    case "scanned":
      return `${base} bg-neutral-700`;
    case "path":
      return `${base} bg-white`;
    default:
      return `${base} bg-transparent`;
  }
};

export default function PathFinderLoader({
  loop = true,
  pauseMs = PAUSE_MS,
  onCycleComplete,
  className,
}: PathFinderLoaderProps) {
  const [grid, setGrid] = useState<CellState[][]>(createEmptyGrid);
  const timeoutsRef = useRef<number[]>([]);
  const mountedRef = useRef(true);
  const onCycleCompleteRef = useRef(onCycleComplete);

  useEffect(() => {
    onCycleCompleteRef.current = onCycleComplete;
  }, [onCycleComplete]);

  const clearTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      if (mountedRef.current) fn();
    }, delay);
    timeoutsRef.current.push(id);
  }, []);

  const setCell = useCallback((point: Point, state: CellState) => {
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      next[point.y][point.x] = state;
      return next;
    });
  }, []);

  const runCycle = useCallback(() => {
    clearTimeouts();

    const empty = createEmptyGrid();
    setGrid(empty);

    schedule(() => {
      const { start, end } = spawnPoints();
      const result = bfs(start, end);
      if (!result) {
        runCycle();
        return;
      }

      const { scanOrder, path } = result;
      const startKey = keyOf(start);
      const endKey = keyOf(end);

      setGrid(() => {
        const next = createEmptyGrid();
        next[start.y][start.x] = "start";
        next[end.y][end.x] = "end";
        return next;
      });

      let elapsed = 0;

      scanOrder.forEach((point) => {
        const pointKey = keyOf(point);
        if (pointKey === startKey || pointKey === endKey) return;

        elapsed += SCAN_DELAY_MS;
        schedule(() => {
          setCell(point, "scanned");
        }, elapsed);
      });

      elapsed += SCAN_DELAY_MS;

      path.forEach((point) => {
        const pointKey = keyOf(point);
        if (pointKey === startKey || pointKey === endKey) return;

        elapsed += PATH_DELAY_MS;
        schedule(() => {
          setCell(point, "path");
        }, elapsed);
      });

      elapsed += pauseMs;

      if (loop) {
        schedule(runCycle, elapsed);
      } else {
        schedule(() => {
          onCycleCompleteRef.current?.();
        }, elapsed);
      }
    }, 40);
  }, [clearTimeouts, loop, pauseMs, schedule, setCell]);

  useEffect(() => {
    mountedRef.current = true;
    runCycle();

    return () => {
      mountedRef.current = false;
      clearTimeouts();
    };
  }, [runCycle, clearTimeouts]);

  return (
    <div
      className={`inline-flex aspect-square w-full items-center justify-center bg-[#151d25] ${className ?? ""}`}
    >
      <div
        className="grid w-full gap-0 bg-[#151d25]"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
        }}
        role="img"
        aria-label="Animación de búsqueda de rutas en progreso"
      >
        {grid.map((row, y) =>
          row.map((state, x) => (
            <div key={`${x}-${y}`} className={cellClassName(state)} />
          ))
        )}
      </div>
    </div>
  );
}
