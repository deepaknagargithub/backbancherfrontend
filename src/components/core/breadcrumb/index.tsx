//Routing
import { Link, useLocation, useNavigate } from "react-router";

//Icons
import { ArrowLeft } from "lucide-react";

//UI Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const BreadcrumbComponent = () => {
  const location = useLocation(); // Get current path
  const navigate = useNavigate(); // Navigation helper

  // Get path segments
  const fullPathnames: string[] = location.pathname.split("/").filter((x) => x);

  // Remove the first segment if it's "content"
  const pathnames =
    fullPathnames[0] === "content" ? fullPathnames.slice(1) : fullPathnames;

  // Function to format breadcrumb text
  const formatBreadcrumbText = (text: string): string => {
    const decodedText = decodeURIComponent(text);

    // Split by hyphen, capitalize each word, join with spaces
    return decodedText
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  return (
    <div className="flex items-center gap-3">
      {pathnames.length > 0 && (
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600 cursor-pointer" />
        </button>
      )}

      <Breadcrumb className="text-sm text-gray-600">
        <BreadcrumbList className="flex items-center">
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link
                to="/content/parts-catalog"
                className="hover:text-primary transition-colors capitalize"
              >
                Home
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          {pathnames.length > 0 && <BreadcrumbSeparator />}

          {pathnames.map((value: string, index: number) => {
            // Build the correct path with /content prepended
            const to = `/content/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;

            return (
              <div key={to} className="flex items-center gap-2">
                {index > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    {!isLast ? (
                      <Link
                        to={to}
                        className="hover:text-primary transition-colors"
                      >
                        {formatBreadcrumbText(value)}
                      </Link>
                    ) : (
                      <span className="text-gray-500">
                        {formatBreadcrumbText(value)}
                      </span>
                    )}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </div>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};

export default BreadcrumbComponent;
