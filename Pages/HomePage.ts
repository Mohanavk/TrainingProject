import{Page, Locator} from'@playwright/test'

export class addProducts{

    private readonly page: Page;
    private readonly productsList:Locator
    private readonly addToCartBtn:Locator;
    private readonly cartLink:Locator;

 constructor(page:Page){

    this.page=page;
    this.productsList=this.page.locator("#tbodyid .card");
    this.addToCartBtn=this.page.getByText("Add to cart");
    this.cartLink=this.page.getByText("Cart");
 }

    //Method to add a specific product to cart
    async addProductToCart(productName:string):Promise<void>
    {

        const productElements=await this.productsList.all();

        for(const product of productElements){
            const name=await product.textContent();

            if(name?.trim()=== productName){
                await product.click();
                break;
            }
        }
this.page.once('dialog',async dialog=>{
    if(dialog.message().includes('added')){
        await dialog.accept();

    }

    });
await this.addToCartBtn.click();
    }

async gotoCart(): Promise<void>{
await this.cartLink.click();
    }


 }
