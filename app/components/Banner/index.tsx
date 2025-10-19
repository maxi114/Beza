import Image from "next/image";
import Link from "next/link";

const Banner = () => {
    return (
        <div
            className='w-full mx-auto max-w-7xl my-10 sm:py-10 px-6 lg:px-8'
            style={{
                width: '100%',
                backgroundImage: "linear-gradient(rgba(34,34,68,0.7),rgba(34,34,68,0.7), rgba(34,34,68,0.7),rgba(255,255,255,0.2)), url('/images/banner/bannerB.png')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className='grid grid-cols-1 lg:grid-cols-2 my-16'>

                {/* COLUMN-1 */}

                <div className="mx-auto sm:mx-0">
                    <div className="py-3 text-center lg:text-start">
                        <h1 className='text-6xl lg:text-80xl font-bold text-white'>
                            The smartest<br /> Way Students <br /> Carpool Together.
                        </h1>
                    </div>
                    <div className="py-3 text-center lg:text-start">
                        <h3 className='text-xl lg:text-3xl font-semibold text-white'>
                            Carpool instantly with verified
                            <br />
                             classmates heading to campus, 
                             <br /> games, concerts, outings, and more
                        </h3>
                    </div>
                    <div className='my-7 text-center lg:text-start'>
                        <Link href="/#Waitlist-section" className='text-sm md:text-xl font-semibold hover:shadow-xl bg-blue text-white py-3 px-6 md:py-5 md:px-14 rounded-full hover:bg-hoblue'>
                            Get Started - Join the waitlist
                        </Link>
                    </div>
                </div>

                {/* COLUMN-2 */}

                <div className='lg:-m-24 lg:pt-20 hidden lg:block'>
                    <Image src="/images/banner/banner2.png" alt="hero-image" width={700} height={642} />
                </div>

            </div>
        </div>
    )
}

export default Banner;
