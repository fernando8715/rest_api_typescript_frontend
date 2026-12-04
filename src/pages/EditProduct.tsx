import { Link, Form, useActionData, type ActionFunctionArgs, redirect, type LoaderFunctionArgs, useLoaderData } from "react-router-dom"

import { type Product } from "../types";

import { Errormessage } from "../components/Errormessage";
import { getProductById, updateProduct } from "../services/ProductService";
import { ProductForm } from "../components/ProductForm";

export async function action({ request, params }: ActionFunctionArgs) {
    const data = Object.fromEntries(await request.formData())

    let error = '';
    if (Object.values(data).includes('')) {
        error = 'Todos los campos son obligatorios'
    }

    if (error.length) {
        return error
    }

    if (params.id !== undefined) {

        await updateProduct(data, +params.id);
        return redirect('/')
    }

}

export const loader = async ({ params }: LoaderFunctionArgs) => {
    if (params.id !== undefined) {
        const product = await getProductById(+params.id);
        if (!product) {
            redirect('/')
        }
        return product
    }
    return null;
}

const availabilityOptions = [
    { name: 'Disponible', value: true },
    { name: 'No Disponible', value: false }
]

export const EditProduct = () => {

    const product = useLoaderData() as Product;
    const error = useActionData() as string;

    return (
        <>
            <div className="flex justify-between">
                <h1 className="text-4xl font-bold text-slate-500" >Editar producto</h1>
                <Link to='/' className="bg-indigo-500 rounded-xl p-4 shadow-sm font-bold text-white hover:bg-indigo-800">Ver productos</Link>
            </div>

            {error && <Errormessage>{error}</Errormessage>}

            <Form
                className="mt-10"
                method="POST"
            >

                <ProductForm
                    product={product}
                />

                <div className="mb-4">
                    <label
                        className="text-gray-800"
                        htmlFor="availability"
                    >Disponibilidad:</label>
                    <select
                        id="availability"
                        className="mt-2 block w-full p-3 bg-gray-50"
                        name="availability"
                        defaultValue={product?.availability.toString()}
                    >
                        {availabilityOptions.map(option => (
                            <option key={option.name} value={option.value.toString()}>{option.name}</option>
                        ))}
                    </select>
                </div>

                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Guardar"
                />
            </Form>
        </>
    )
}
