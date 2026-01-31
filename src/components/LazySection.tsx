import { Suspense, lazy, ComponentType, useEffect, useState, useRef } from "react";

interface LazySectionProps {
  importFn: () => Promise<{ default: ComponentType }>;
  fallback?: React.ReactNode;
}

const LazySection = ({ importFn, fallback }: LazySectionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [Component, setComponent] = useState<ComponentType | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px", // Start loading 200px before entering viewport
        threshold: 0,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && !Component) {
      importFn().then((module) => {
        setComponent(() => module.default);
      });
    }
  }, [isVisible, Component, importFn]);

  const defaultFallback = (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div ref={ref}>
      {Component ? (
        <Suspense fallback={fallback || defaultFallback}>
          <Component />
        </Suspense>
      ) : (
        fallback || defaultFallback
      )}
    </div>
  );
};

export default LazySection;
