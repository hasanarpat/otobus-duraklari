type PageContainerProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Mobil öncelikli sayfa sarmalayıcı: yatay padding ve max-width.
 */
export function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <div
      className={
        'mx-auto w-full max-w-lg px-4 pb-8 pt-6 sm:px-6 ' + className
      }
    >
      {children}
    </div>
  );
}
