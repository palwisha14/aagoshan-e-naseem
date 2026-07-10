import TextSlider from "../common/slidertext"
import BrandStory from "./BrandStory";
import CustomerReviews from "./CustomerReviews";
import BestSellers from "./estSellers";
import FeaturedCategories from "./FeaturedCategories";
import InstagramGallery from "./InstagramGallery";
import NewArrivals from "./NewArrivals"
import Newsletter from "./Newsletter";
import SummerCollectionBanner from "./SummerCollectionBanner";
import WhyChooseUs from "./WhyChooseUs";

export default function HomeBanner() {
  return (
    <>
       <TextSlider/>
       <FeaturedCategories/>
       <NewArrivals/>
       <BestSellers/>
       <WhyChooseUs/>
       <SummerCollectionBanner/>
       <CustomerReviews/>
       <BrandStory/>
       <InstagramGallery/>
       <Newsletter/>
    </>
  );
}