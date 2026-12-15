import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <section
      aria-label="Page Not Found"
      className="flex min-h-screen items-center justify-center px-4 bg-background text-foreground"
    >
      <Seo routeKey="notFound" />
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold gradient-text">404</h1>
        <p className="text-xl text-muted-foreground">Oops! Page not found</p>
        <Button asChild>
          <Link to="/">Return to Home</Link>
        </Button>
      </div>
    </section>
  );
};

export default NotFound;
