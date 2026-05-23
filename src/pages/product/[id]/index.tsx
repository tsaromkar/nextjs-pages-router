import { useRouter } from 'next/router';

export default function Product() {
    const router = useRouter();
    const { id } = router.query;
    return (
        <div>
            This is the product page for product with id {id}.
        </div>
    );
}