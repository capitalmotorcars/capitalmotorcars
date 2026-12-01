import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { VehicleTypeTemplate } from '@/components/vehicles/VehicleTypeTemplate';
import { getVehicleTypeBySlug } from '@/services/vehicleTypeService';
import { VehicleType } from '@/types/vehicle';
import { Loader2 } from 'lucide-react';

function buildFallbackVehicle(slug: string): VehicleType {
    const formattedName = slug
        .split('-')
        .map((w) => (['bmw', 'gmc', 'x3', 'x5', 'x7', 'q5', 'q7', 'a4', 'gv70', 'gv80', 'ev9', 'i4', 'cr', 'v', 'rav4'].includes(w.toLowerCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
        .join(' ');
    const brandName = formattedName.split(' ')[0] || 'Capital Motor Cars';
    return {
        id: `fallback-${slug}`,
        slug,
        name: formattedName,
        bodyStyle: 'SUV',
        image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1600&auto=format&fit=crop',
        vehicleName: formattedName,
        description: `Lease the 2026 ${formattedName} in New Jersey and New York with Capital Motor Cars. Secure wholesale fleet pricing, true $0 down options, captive buy-rate financing, and complimentary doorstep delivery.`,
        highlights: ['Wholesale Fleet Pricing', 'True $0 Down Available', '24-Hour Doorstep Delivery', 'Full Factory Warranty'],
        idealFor: ['NJ & NY Commuters', 'Families & Executives'],
        popularBrands: [brandName],
        features: ['All-Wheel Drive Available', 'Apple CarPlay & Android Auto', 'Advanced Driver Assistance'],
        startingPrice: 0,
        fuelTypes: ['gasoline'],
        drivetrain: ['AWD'],
        passengerCapacity: 5,
        cargoSpace: 'large',
        year: 2026,
        metaTitle: `${formattedName} Lease Deals NJ & NY (December 2026) | $0 Down | Capital Motor Cars`,
        metaDescription: `Compare December 2026 ${formattedName} lease specials in NJ & NY with $0 down options, wholesale fleet pricing, and free doorstep delivery.`
    };
}

export default function VehicleDetailsPage() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [vehicle, setVehicle] = useState<VehicleType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let active = true;

        async function fetchVehicle() {
            if (!slug) {
                navigate('/vehicles/sedan', { replace: true });
                return;
            }
            setLoading(true);
            setError(false);
            setVehicle(null);

            let targetSlug = slug;
            if (slug === 'luxury') {
                targetSlug = 'corvette';
            } else if (slug === 'sedan-mercedes-e350' || slug === 'sedan') {
                targetSlug = 'mercedes-e350';
            } else if (slug === 'cayenne-e-hybrid') {
                targetSlug = 'porsche-cayanne';
            } else if (slug === 'suv') {
                targetSlug = 'mercedes-amg';
            } else if (slug === '911-gts-hybrid-cabriolet' || slug === 'convertible' || slug === 'sport-convertible') {
                targetSlug = '911-hybrid-convertible';
            } else if (slug === 'coupe') {
                targetSlug = 'm8-coupe-competition';
            } else if (slug === 'truck') {
                targetSlug = 'f150-regular-cab-xl';
            } else if (slug === 'electric') {
                targetSlug = 'sedan-rs-etron-gt';
            } else if (slug === 'hybrid') {
                targetSlug = 'sedan-750e';
            }

            try {
                const { success, data } = await getVehicleTypeBySlug(targetSlug);

                if (!active) {
                    return; // Ignore result if the component slug has changed
                }

                if (success && data) {
                    setVehicle(data);
                } else {
                    setVehicle(buildFallbackVehicle(slug));
                }
            } catch (err) {
                if (!active) return;
                console.error("Failed to fetch vehicle:", err);
                setVehicle(buildFallbackVehicle(slug));
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchVehicle();

        return () => {
            active = false;
        };
    }, [slug, navigate]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <Loader2 className="h-8 w-8 animate-spin text-accent" />
            </div>
        );
    }

    if (error || !vehicle) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <Loader2 className="h-8 w-8 animate-spin text-accent" />
            </div>
        );
    }

    return <VehicleTypeTemplate vehicle={vehicle} />;
}
