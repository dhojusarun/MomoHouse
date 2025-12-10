import React from "react";
import QRcode from "../../assets/images/QRcode.png";
import { MdPhoneAndroid } from "react-icons/md";
function Advice() {
  return (
    <div className="p-20">
      <h1 className="font-bold text-4xl justify-center items-center p-10 gap-4 flex">
        <span className="text-orange-500">Allergy</span>Advice
      </h1>
      <div className="space-y-10">
        <h1>
          Lorem ipsum dolor sit amet consectetur. Feugiat lectus sit est blandit
          in gravida. Nisl facilisis luctus sit porttitor placerat purus
          tincidunt. Cursus nascetur a mauris odio quis sociis pretium nisl. In
          viverra diam dis montes orci congue vulputate magna ullamcorper.
          Semper tellus ipsum felis maecenas ultrices turpis amet euismod
          malesuada. Amet sed neque vitae malesuada quis sed urna. Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda ipsa quod non repudiandae labore culpa harum nesciunt, laborum eaque modi!
        </h1>

        <h1>
          Feugiat orci feugiat cursus risus tincidunt. Aliquet nam iaculis
          bibendum tortor varius sit. Volutpat nunc nisl quisque elit. Ac est
          ultricies risus et sed. Donec auctor tristique quam morbi pellentesque
          et. Scelerisque dui id arcu laoreet iaculis nunc et nulla sed. Aliquet
          nullam vulputate quis ut mi placerat auctor. Ipsum massa suspendisse
          netus mollis interdum Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti, hic!
        </h1>

        <h1>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Atque
          numquam provident repudiandae iste minima repellendus consequuntur
          eveniet harum quia. Molestias eveniet delectus tenetur, minus hic
          alias fuga. Illum a ipsum possimus deleniti facere non dignissimos
          explicabo maiores ab iure quaerat necessitatibus, vitae sit, deserunt
          recusandae laborum numquam quia dolorem! Eum!Lorem Lorem ipsum dolor
          sit amet.
        </h1>

        <h1>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Magnam alias
          ex rem blanditiis tempora cupiditate excepturi? Tempora, rerum
          repellendus fugiat assumenda expedita veritatis eos laboriosam!
          Obcaecati placeat voluptatem odit accusantium facere doloribus quam
          vitae facilis sit. Tempora culpa ipsam eos mollitia eligendi vel
          labore est ipsa quasi sint, alias quos a libero quidem dolorem
          adipisci praesentium veritatis modi incidunt sapiente? Omnis tempora
          maiores consequatur enim inventore harum tenetur veritatis in!
        </h1>

        <h1>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Magnam alias
          ex rem blanditiis tempora cupiditate excepturi? Tempora, rerum
          repellendus fugiat assumenda expedita veritatis eos laboriosam!
          Obcaecati placeat voluptatem odit accusantium facere doloribus quam
          vitae facilis sit. Tempora culpa ipsam eos mollitia eligendi vel
          labore est ipsa quasi sint, alias quos a libero quidem dolorem
          adipisci praesentium veritatis modi incidunt sapiente? Omnis tempora
          maiores consequatur enim inventore harum tenetur veritatis in!
        </h1> <br />
      </div>
        <p className="text-center text-2xl">
            <span className="text-[#0C6967] text-2xl font-bold text-center">
              Scan the QR code <br />
            </span>
              You can also check the allergy advices using your phone as well
            </p> <br />
            <img src={QRcode} alt="" className="m-auto" />
            <h1 className="text-2xl font-bold flex gap-2 items-center justify-center">
              <span className="text-orange-500">Scan </span> Me!
              <MdPhoneAndroid size={25} />
            </h1>
    </div>
  );
}

export default Advice;