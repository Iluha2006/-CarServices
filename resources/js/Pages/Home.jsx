
import { Head, Link } from '@inertiajs/react';

import Header from "../Layouts/Header";
import Main from '@/Layouts/Main';

export default function Welcome() {
    return (
        <>
            <Head title="АвтоЗапчасти - Главная" />
            <Header />
            
            <Main/>
        </>
    );
}