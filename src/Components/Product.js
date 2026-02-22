import React, {useState} from 'react';
const Product = () => {

    const [state, setState] = useState({
        product: [
            {
                sno: 1,
                image: "https://th.bing.com/th/id/OIP.MCgJTRE0KP290O0vaf_F9QHaJM?w=134&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
                name: "iPhone 14 Pro Max",
                price: 120000,
                qnt: 5
            },
            {
                sno: 2,
                image: "https://th.bing.com/th/id/OIP.RlO82131inNc-RuFuMAkxwHaHa?w=166&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
                name: "Lenovo Legion 5 Pro",
                price: 82000,  
                qnt: 15
            },
            {
                sno: 3,
                image: "https://th.bing.com/th/id/OIP.4SpgHK4Vt_Pu6yPzhcMrwAHaHa?w=214&h=214&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
                name: "Mouse Logitech G502 Hero",
                price: 2000,  
                qnt: 0
            }
        ]
    })

    return (
        <>
            <div className="container mt-4">
                {
                    state.product.map((item) => {
                        return (
                            <div className="card shadow-lg mt-2">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-3">
                                            <img src={item.image} alt="" width={100} className="mx-5"/>
                                        </div>

                                        <div className="col-md-9">
                                            <p className="display-5">{item.name}</p>
                                            <p className="display-6 fw-bold">&#8377; {item.price}/-</p>
                                            {
                                                item.qnt > 5 ? <span className="badge bg-success">In Stock</span> : 
                                                item.qnt <= 5 && item.qnt > 0 ? <span className="badge bg-warning text-dark">Low Stock</span> : 
                                                <span className="badge bg-danger">Out of Stock</span>
                                            }
                                        </div>
                                    </div>      
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}
export default Product;