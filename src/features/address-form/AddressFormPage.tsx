import BadPatternAddressForm from '@/features/address-form/BadPatternAddressForm'
import GoodPatternAddressForm from '@/features/address-form/GoodPatternAddressForm'

const AddressFormPage = () => {
  return (
    <div className="p-8">
        <h1 className="text-3xl font-bold">住所フォーム</h1>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
            <GoodPatternAddressForm />
            <BadPatternAddressForm />
        </div>
    </div>
  )
}

export default AddressFormPage
