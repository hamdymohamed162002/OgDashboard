import { UseFormProps, UseFormReturn, useForm } from "react-hook-form"

const useMUI = (props: UseFormProps): UseFormReturn & { muiRegister: (name: string, options?: any) => any } => {
  const res = useForm(props);
  return {
    ...res, muiRegister: (name: string, options?: any) => {
      return {
        ...res.register(name, options),
        InputLabelProps: { shrink: !!res.watch(name, null) },
      }
    }
  };
}

export default useMUI