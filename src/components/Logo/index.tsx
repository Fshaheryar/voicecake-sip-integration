import Link from "next/link";
import Image from "@/components/Image";

type LogoProps = {
    className?: string;
};

const Logo = ({ className }: LogoProps) => {
    return (
        <Link className={`flex relative h-auto w-auto min-w-[80px] justify-center items-center ${className || ""}`} href="/">
            <Image
                className="size-full opacity-100 dark:!hidden min-w-[80px]"
                src="/images/voice-cake-logo-dark.png"
                alt="Voice Cake Logo"
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: 'auto', height: 'auto' }}
                priority
                quality={100}
            />
            <Image
                className="!hidden opacity-100 dark:!block min-w-[80px]"
                src="/images/voice-cake-logo-light.png"
                alt="Voice Cake Logo"
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: 'auto', height: 'auto' }}
                priority
                quality={100}
            />
        </Link>
    );
};

export default Logo;
