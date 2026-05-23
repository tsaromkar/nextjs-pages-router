import { useRouter } from 'next/router';

export default function About() {
const router = useRouter();
  const name = router.query.name;
  return (
    <div>
      This is the about page.
      <br />
      {name && `Hello ${name}!`}
    </div>
  );
}