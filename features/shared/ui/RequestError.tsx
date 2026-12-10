type RequestErrorProps = {
  message: string;
};

export default function RequestError({ message }: RequestErrorProps) {
  return <p role="alert">{message}</p>;
}
