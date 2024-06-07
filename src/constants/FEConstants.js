export const GENERAL_ERROR = {
    message: 'Opps! There was an error...',
    code: 'Try refreshing the page, if the problem persists, try contacting the admin'
}

export const constants = {
    ADD_TO_CART: "ADD_TO_CART",
    REMOVE_FROM_CART: "REMOVE_FROM_CART",
    CALCULATE_TOTAL_PRICE: "CALCULATE_TOTAL_PRICE",
    UPDATE_PRODUCT_QUANTITY: "UPDATE_PRODUCT_QUANTITY",
}


export const CHANNEL_ID = "UCcDtD5h2GvpIhYAIKdJJZYg";
export const CHANNEL_URL = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`)
export const YT_REQUEST_URL = `https://api.rss2json.com/v1/api.json?rss_url=${CHANNEL_URL}`

export const IS_AUTH = "authenticated"