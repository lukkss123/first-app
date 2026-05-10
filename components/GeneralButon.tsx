type Props = {
  text: string;
};

export default function GeneralButon({ text }: Props) {
  return <button>{text}</button>;
}