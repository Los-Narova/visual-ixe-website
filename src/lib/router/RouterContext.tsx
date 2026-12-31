import React, { createContext, useContext, useEffect, useState } from 'react';

interface RouterContextType {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextType>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [search, setSearch] = useState<string>(() => window.location.search || '');

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
      setSearch(window.location.search || '');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    // If URL has search query or hash
    const [pathPart, queryPart] = to.split('?');
    const newSearch = queryPart ? `?${queryPart}` : '';
    
    window.history.pushState({}, '', to);
    setPathname(pathPart || '/');
    setSearch(newSearch);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <RouterContext.Provider value={{ pathname, search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export function Link({ href, className = '', children, ...rest }: LinkProps) {
  const { navigate, pathname } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (rest.target === '_blank') return;
    if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
      return; // External link
    }
    e.preventDefault();
    navigate(href);
  };

  const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <a
      href={href}
      onClick={handleClick}
      className={className}
      data-active={isActive ? 'true' : undefined}
      {...rest}
    >
      {children}
    </a>
  );
}
