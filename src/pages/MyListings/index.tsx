import { deleteCategory, getCategory } from "@/api/savedProducts";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "react-toastify";
import ProductList from "./components/ProductList";
import Spkhorizontalcards from "@/@spk/uielements/spkhorizontalcards";
import Pageheader from "@/components/common/page-header/pageheader";

// Define the expected type for categories
interface Category {
  id: string;
  image: string;
  created_at: string;
  modified_at: string;
  name: string;
  description: string;
}

const SavedProducts: React.FC = () => {
  const [currentCategoryId, setCurrentCategoryId] = useState<string | null>(
    null
  );
  const [showCategoryProducts, setShowCategoryProducts] = useState(false);
  const [currentCategoryName, setCurrentCategoryName] = useState("");

  // Fetch saved categories with React Query
  const {
    data: savedCategoryData,
    isLoading,
    refetch: savedCategoryDataRefetch,
  } = useQuery({
    queryKey: ["getCategory"],
    queryFn: async () => {
      const response = await getCategory();
      return response.data; // Extract `data` from the AxiosResponse
    },
  });

  const { mutate: deleteGetCategoryMutate } = useMutation({
    mutationFn: deleteCategory,
    mutationKey: ["deleteGetCategory"],
    onSuccess: () => {
      toast.success("Category deleted successfully.");
      savedCategoryDataRefetch();
      if (showCategoryProducts) {
        setShowCategoryProducts(false);
      }
    },
    onError: (e) => {
      toast.error(e.message);
    },
  });

  // Skeleton Loader Component
  const SpkhorizontalSkeleton = () => (
    <div className="grid grid-cols-12 gap-0 animate-pulse bg-white p-6 rounded-md">
      <div className="lg:col-span-2 xl:col-span-1 col-span-12">
        <div className="h-20 w-20 md:w-32 bg-gray-300 rounded-md"></div>
      </div>
      <div className="lg:col-span-10 xl:col-span-11 col-span-12">
        <div className="flex flex-col lg:flex-row">
          <div className="box-header">
            <div className="h-6 bg-gray-300 rounded w-32 mb-2"></div>
          </div>
          <div className="box-body">
            <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
          </div>
        </div>
        <div className="flex items-center justify-center lg:justify-start gap-x-2 px-5 pb-2">
          <div className="px-6 md:px-16 h-10 bg-gray-300 rounded-md"></div>
          <div className="px-6 md:px-16 h-10 bg-gray-300 rounded-md"></div>
        </div>
      </div>
    </div>
  );

  const handleDelete = (id: string) => {
    deleteGetCategoryMutate({ saveID: id });
  };

  const handleViewSearch = (categoryId: string, categoryName: string) => {
    setCurrentCategoryId(categoryId);
    setCurrentCategoryName(categoryName);
    setShowCategoryProducts(true);
  };

  const handleBackToCategories = () => {
    setShowCategoryProducts(false);
    setCurrentCategoryId(null);
  };

  const capitalizeFirstLetter = (str: string) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  const formattedCategoryName = capitalizeFirstLetter(currentCategoryName);

  return (
    <>
      {!showCategoryProducts ? (
        <>
          <Pageheader
            currentpage="BlueRitt ProductVault"
            activepage="BlueRitt ProductVault"
            mainpage="Saved Searches"
          />
          <div className="box p-6 rounded-md">
            <div className="text-lg font-semibold pb-6">Saved Searches</div>
            {isLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <SpkhorizontalSkeleton key={index} />
                ))
              : savedCategoryData?.map((category: Category) => (
                  <Spkhorizontalcards
                    key={category.id}
                    Navigate="#!"
                    Imgposition="before"
                    CardFooter={true}
                    Imagesrc={category.image}
                    Imgclass="img-fluid rounded-md w-full md:w-20"
                    Footertext={`Last updated: ${new Date(
                      category.modified_at
                    ).toLocaleString()}`}
                    Title={category.name}
                    onDelete={() => handleDelete(category.id)}
                    onViewSearch={() =>
                      handleViewSearch(category.id, category.name)
                    }
                  >
                    <h6 className="box-title fw-medium">{category.name}</h6>
                    <p className="card-text">{category.description}</p>
                  </Spkhorizontalcards>
                ))}
          </div>
        </>
      ) : (
        <>
          <Pageheader
            currentpage="BlueRitt ProductVault"
            activepage="BlueRitt ProductVault"
            mainpage={`${currentCategoryName} related products`}
          />
          <div className="w-full box p-5">
            <div className="mb-4 items-center">
              <button
                onClick={handleBackToCategories}
                className="mr-4 px-4 py-2 text-black bg-gray-300 rounded-md flex items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Categories
              </button>
              <h2 className="text-xl mt-5 font-semibold">
                {formattedCategoryName} related products
              </h2>

              {currentCategoryId && (
                <ProductList
                  categoryId={currentCategoryId}
                  categoryName={currentCategoryName}
                />
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SavedProducts;
