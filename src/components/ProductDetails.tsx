import { Form, redirect, useFetcher, useNavigate, type ActionFunctionArgs } from "react-router-dom"
import type { Product } from "../types"
import { formatCurrency } from '../utils'
import { deleteProduct } from "../services/ProductService"

type ProductDetailsProp = {
    product: Product
}

export const action = async ({ params }: ActionFunctionArgs) => {
    if (params.id !== undefined) {
        await deleteProduct(+params.id)
    }
    return redirect('/')
}


export const ProductDetails = ({ product }: ProductDetailsProp) => {

    const navigate = useNavigate();
    const fetcher = useFetcher();

    return (
        <tr className="border-b ">
            <td className="p-3 text-lg text-gray-800">
                {product.name}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {formatCurrency(product.price)}
            </td>
            <td className="p-3 text-lg text-gray-800">
                <fetcher.Form
                    method="POST"
                >
                    <button
                        type='submit'
                        name='id'
                        value={product.id}
                        className={`w-full ${product.availability ? 'text-black' : 'text-red-600'} font-semibold rounded-lg border border-gray-400 hover:cursor-pointer hover:border-black`}
                    >
                        {product.availability ? 'Disponible' : 'No disponible'}
                    </button>
                </fetcher.Form>
            </td>
            <td className="p-3 text-lg text-gray-800 ">

                <div className="flex gap-2 items-center">
                    <button
                        onClick={() => navigate(`/productos/${product.id}/editar`)}
                        className="bg-indigo-600 hover:bg-indigo-800 uppercase text-sm text-white rounded-lg p-2 w-full my-2"
                    >
                        Editar
                    </button>
                </div>

                <Form
                    className="w-full"
                    method="POST"
                    action={`productos/${product.id}/eliminar`}
                    onSubmit={(e) => {
                        if (!confirm('¿Esta seguro que deseas eliminar el producto')) {
                            e.preventDefault();
                        }
                    }}
                >
                    <input
                        type="submit"
                        className="bg-red-600 hover:bg-red-800 uppercase text-sm text-white rounded-lg p-2 w-full mb-2"
                        value='Eliminar'
                    />
                </Form>

            </td>
        </tr>
    )
}
