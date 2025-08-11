class APiUtils
{
   

    constructor(apiContext,loggingPayload)
    {
        this.apiContext = apiContext; //initialize the apiContext assigined to the local class instance variable
        this.loggingPayload = loggingPayload; //initialize the loggingPayload assigned to the local class instance variable
    }
   
   /**
    * 
    * @returns token
    * This function is used to get the token from the API lognin endpoint
    * It sends a POST request to the login endpoint with the loggingPayload data
    */
    async getToken(){
            const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",  
                {
                    data:this.loggingPayload
                })

           
            console.log(await loginResponse.json()); //log the response
            const loginResponseJson = await loginResponse.json();
            const token =  loginResponseJson.token;
            console.log(`Token is ${token}`); //log the token
            return token; //return the token
    }

    async createOrder(orderPayload){
         let response = {};
         response.token = await this.getToken(); //get the token from the getToken method
         const orderResponse= await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                    {
                        data:orderPayload,
                        headers:{
                            'Authorization': response.token, //set the authorization header with the token
                            'content-type' : 'application/json'
                        }
                    })
        
                    const orderResponsejson =  await orderResponse.json();
                    console.log(orderResponsejson); //log the order response
                    const orderID = orderResponsejson.orders[0];
                    response.orderID = orderID; //assign the order ID to the response object
                    console.log(`Order ID is ${orderID}`);
                    return response; //return the order ID
    }


}

module.exports = { APiUtils }; //export the APIUtils class so that it can be used in other files