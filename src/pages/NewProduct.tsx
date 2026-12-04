import { Link, Form, useActionData, type ActionFunctionArgs, redirect } from "react-router-dom"

import { Errormessage } from "../components/Errormessage";
import { addProduct } from "../services/ProductService";
import { ProductForm } from "../components/ProductForm";

export async function action({ request }: ActionFunctionArgs) {
    const data = Object.fromEntries(await request.formData())

    let error = '';
    if (Object.values(data).includes('')) {
        error = 'Todos los campos son obligatorios'
    }

    if (error.length) {
        return error
    }

    await addProduct(data);

    return redirect('/')
}

export const NewProduct = () => {

    const error = useActionData() as string;

    return (
        <>
            <div className="flex justify-between">
                <h1 className="text-4xl font-bold text-slate-500" >Registrar producto</h1>
                <Link to='/' className="bg-indigo-500 rounded-xl p-4 shadow-sm font-bold text-white hover:bg-indigo-800">Ver productos</Link>
            </div>

            {error && <Errormessage>{error}</Errormessage>}

            <Form
                className="mt-10"
                method="POST"
            >

                <ProductForm />

                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Registrar Producto"
                />
            </Form>
        </>
    )
}
