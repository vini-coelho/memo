"use client";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import Button from "@/components/Button";
import Input from "@/components/form/Input";
import GoogleButton from "@/components/GoogleButton";
import { useAuth } from "@/hooks/useAuth";

interface Fields {
  email: string;
  password: string;
}

const schema = yup.object().shape({
  email: yup.string().email("Email inválido").required("Email é obrigatório"),
  password: yup
    .string()
    .min(6, "A senha deve ter pelo menos 6 caracteres")
    .required("Senha é obrigatória"),
});

export default function AddFlashCard() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Fields>({
    resolver: yupResolver(schema),
  });
  const { signInWithGoogle } = useAuth();

  async function onSubmit(data: Fields) {
    console.log("data", data);
    reset();
  }

  return (
    <div className="font-sans bg-main flex flex-col items-center min-h-screen p-8 sm:p-20">
      <h1 className="text-4xl font-bold tracking-tight text-light">
        Welcome to <span className="text-accent">Memo</span>.
      </h1>
      <form
        className="flex flex-col gap-4 w-full max-w-md mt-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          {...register("email")}
          type="email"
          placeholder="Email"
          error={errors.email?.message}
        />
        <Input
          {...register("password")}
          type="password"
          placeholder="Senha"
          error={errors.password?.message}
        />
        <Button type="submit" disabled={isSubmitting}>
          Login
        </Button>
      </form>
     <GoogleButton onClick={signInWithGoogle}/>
    </div>
  );
}
