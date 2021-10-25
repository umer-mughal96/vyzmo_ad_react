

const initialState = {
    name:'',
    desc:'',
    rloading:''
}

const Campaign = (state = initialState, action) =>{
    const {type, payload} = action
    switch(type){

        case 'ADD_CAMPAIGN_LOADING':
            return {
                ...state,
                rloading: true,
            }

            case 'ADD_CAMPAIGN_SUCCESS':
                return {
                    ...state,
                    rloading: true,
                    newCampaign: [payload]
                }

                case 'ADD_CAMPAIGN_FAILED':
            return {
                ...state,
                rloading: true,
                newCampaign: [payload]
            }
        default:
            return state
    }
}
export default Campaign