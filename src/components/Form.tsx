
export default function Form() {
  return (
    <div className="mt-6 p-6 bg-white rounded-lg shadow-md flex flex-col gap-6">
    <p className="font-medium">+ Thêm hóa đơn mới</p>
    <form action="" className="flex flex-row gap-10">
        <input type="text" name='name' placeholder='Tên chủ hộ'
        className="border p-1 rounded-lg"/>
        <input type="number" placeholder='Số tiền' 
        className="border p-1 rounded lg"/>
        <select name="" id="" className="border p-1 rounded-lg">
            <option value="">Chưa thanh toán</option>
            <option value="">Đã thanh toán</option>
        </select>
        <button className="bg-blue-500 px-4 rounded-lg text-white">Thêm</button>
    </form>
    </div>
  )
}
