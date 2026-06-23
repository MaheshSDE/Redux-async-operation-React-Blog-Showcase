const initialState = {
  data: [],
  loading: false,
  error: null,
}

const blogReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_BLOGS_REQUEST':
      return {...state, loading: true, error: null}
    case 'FETCH_BLOGS_SUCCESS':
      return {...state, loading: false, data: action.payload, error: null}
    case 'FETCH_BLOGS_FAILURE':
      return {...state, loading: false, error: action.payload}
    default:
      return state
  }
}

export default blogReducer
