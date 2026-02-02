
import { Hompage } from '../Component/Hompage'
import { PetsSection } from '../Component/Petsection'
import { Banner } from '../Component/Banner'
import { Product } from '../Component/Product'
import { PetSellers } from '../Component/PerSeller'
import { AdoptionBanner } from '../Component/AdoptionBanner'
import { PetKnowledge } from '../Component/PetKnowledge'
import { Knowledge } from '../Component/Knowledge'


export const Index = () => {
  return (
    <div>
     <Hompage/>
     <PetsSection/>
     <Banner/>
     <Product/>
     <PetSellers/>
     <AdoptionBanner/>
     <Knowledge/>
    </div>
  )
}
