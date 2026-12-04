import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom"
import { getProducts, updateAvailability } from "../services/ProductService"
import { ProductDetails } from "../components/ProductDetails";
import type { Product } from "../types";

export const loader = async () => {
    return await getProducts();
}

export const action = async ({ request }: ActionFunctionArgs) => {
    const { id } = Object.fromEntries(await request.formData());
    await updateAvailability(+id);
}

export const Products = () => {

    const products = useLoaderData() as Product[];

    return (
        <>
            <div className="flex justify-between">
                <h1 className="text-4xl font-bold text-slate-500" >Productos</h1>
                <Link to='productos/nuevo' className="bg-indigo-500 rounded-xl p-4 shadow-sm font-bold text-white hover:bg-indigo-800">Agregar producto</Link>
            </div>

            <div className="p-2">
                <table className="w-full mt-5 table-auto">
                    <thead className="bg-slate-800 text-white">
                        <tr>
                            <th className="p-2">Producto</th>
                            <th className="p-2">Precio</th>
                            <th className="p-2">Disponibilidad</th>
                            <th className="p-2">Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {products.map(product =>
                            <ProductDetails
                                key={product.id}
                                product={product}
                            />
                        )}

                    </tbody>

                </table>
            </div>


        </>
    )
}
