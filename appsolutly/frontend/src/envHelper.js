export default function BaseUri() {
    const {REACT_APP_IS_DEV, REACT_APP_DEV_BASE_URI, REACT_APP_PRO_BASE_URI} = process.env;

    return REACT_APP_IS_DEV ? REACT_APP_DEV_BASE_URI : REACT_APP_PRO_BASE_URI;
};