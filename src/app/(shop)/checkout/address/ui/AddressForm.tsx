"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type FormInputs = {
  firstName: string;
  lastName: string;
  address: string;
  address2?: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
}

interface Props {
  countries: any[];
  userStoredAddress?: any;
}

export const AddressForm = ({ countries, userStoredAddress }: Props) => {
  const router = useRouter();

  const { register, handleSubmit, formState: { isValid } } = useForm<FormInputs>({
    defaultValues: {
      firstName: "",
      lastName: "",
      address: "",
      address2: "",
      postalCode: "",
      city: "",
      country: "DO",
      phone: "",
    }
  });

  const onSubmit = (data: FormInputs) => {
    localStorage.setItem("checkout-address", JSON.stringify(data));
    router.push("/checkout");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-2 sm:gap-5 sm:grid-cols-2">
      <div className="flex flex-col mb-2">
        <span>Nombres</span>
        <input 
          type="text" 
          className="p-2 border rounded-md bg-gray-200" 
          {...register("firstName", { required: true })} 
        />
      </div>

      <div className="flex flex-col mb-2">
        <span>Apellidos</span>
        <input 
          type="text" 
          className="p-2 border rounded-md bg-gray-200" 
          {...register("lastName", { required: true })} 
        />
      </div>

      <div className="flex flex-col mb-2">
        <span>Dirección</span>
        <input 
          type="text" 
          className="p-2 border rounded-md bg-gray-200" 
          {...register("address", { required: true })} 
        />
      </div>

      <div className="flex flex-col mb-2">
        <span>Dirección 2 (opcional)</span>
        <input 
          type="text" 
          className="p-2 border rounded-md bg-gray-200" 
          {...register("address2")} 
        />
      </div>

      <div className="flex flex-col mb-2">
        <span>Código postal</span>
        <input 
          type="text" 
          className="p-2 border rounded-md bg-gray-200" 
          {...register("postalCode", { required: true })} 
        />
      </div>

      <div className="flex flex-col mb-2">
        <span>Ciudad</span>
        <input 
          type="text" 
          className="p-2 border rounded-md bg-gray-200" 
          {...register("city", { required: true })} 
        />
      </div>

      <div className="flex flex-col mb-2">
        <span>País</span>
        <select 
          className="p-2 border rounded-md bg-gray-200" 
          {...register("country", { required: true })}
        >
          <option value="">[ Seleccione ]</option>
          <option value="DO">República Dominicana</option>
        </select>
      </div>

      <div className="flex flex-col mb-2">
        <span>Teléfono</span>
        <input 
          type="text" 
          className="p-2 border rounded-md bg-gray-200" 
          {...register("phone", { required: true })} 
        />
      </div>

      <div className="flex flex-col mb-2 sm:mt-10">
        <button 
          type="submit"
          className="btn-primary flex w-full sm:w-1/2 justify-center"
          disabled={!isValid}
        >
          Siguiente
        </button>
      </div>
    </form>
  );
};
