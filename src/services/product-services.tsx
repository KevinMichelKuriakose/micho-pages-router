import { ServiceBase } from "./service-base";
export class ProductService extends ServiceBase{

    static async getProducts() {
        const response = await fetch(this.getURL("/products"),{
            next:{
                revalidate:60
            }
        });
        return response.json();
    }

    static async getProductById(id:any) {
        const response = await fetch(this.getURL(`/products/${id}`),{
            next:{
                revalidate:30
            }
        })
        return response.json();
    }
}
