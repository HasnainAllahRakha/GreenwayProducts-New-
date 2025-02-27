//Base Url
export let baseUrl = "https://greenway-products-backend.vercel.app/";
//Url to add user via admin
export let addUser = "/api/v1/admin/register";
//Url to fetch exhibition
export let exhibitionsGet = `${baseUrl}/api/v1/event/get-all`
//Url to fetch category
export let fetchCategoryUrl = `${baseUrl}/api/v1/category`;
//Url to fetch Products that are active
export let productsUrl = `${baseUrl}/api/v1/product/active-products`;
//Url to fetch BLogs that are active
export let blogsUrl = `${baseUrl}/api/v1/blog/active-blogs`;
//Url to fetch catalog
export let catalogUrl = `${baseUrl}/api/v1/catalog/send-catalog`;
//Url to fetch AboutCustomers
export let AboutCustomersUrl = "/api/v1/partner-logo";
//Url to fetch SubCategory
export let subCategoryUrl = "/api/v1/sub-category/by-category-id/";
//Url to fetch product based on Category
export let categoryBasedProduct =
	"/api/v1/product/active-products-by-category-id/";
//Url to fetch product based on SubCategory
export let subCategoryBasedProduct =
	"/api/v1/product/active-products-by-sub-category-id/";
//Url to fetch Active product count based on SubCategory
export let subCategoryProductCount =
	"/api/v1/count/products-count-by-sub-category-id/";
//Url to fetch User Roles
export let userRoles = "/api/v1/permission/";
//Url to update role
export let updateRoles = "/api/v1/admin/update-role/";

