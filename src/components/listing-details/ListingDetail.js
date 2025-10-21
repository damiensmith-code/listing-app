import React from 'react'
import './ListingDetail.css'

function ListingDetail() {
  return (
    <div className='listing-detail'>
        <div className='listing-detail-content'>
          <img className='listing-detail-img' src='https://images.pexels.com/photos/302769/pexels-photo-302769.jpeg'/> 
          <h1 className='listing-detail-title'>
            Beautiful houses for sale
            <div className='listing-detail-action'>
                <i class="listing-detail-action-icon fa-solid fa-pen-to-square"></i>
                <i class="listing-detail-action-icon fa-solid fa-trash"></i> 
            </div>  
          </h1> 
            <div className='listing-detail-meta-info'>
                <span className='listing-detail-author'>Author - <strong>Kurowashi Sakura</strong></span>
                <span className='listing-detail-time'>6 hrs ago</span>
            </div>
            <p className='listing-detail-description'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam sem arcu, eleifend eu purus ut, tincidunt iaculis justo. Integer tristique nec odio et consequat. Nulla facilisi. Quisque a erat eu ante feugiat dapibus. Donec a risus commodo sem venenatis volutpat. Vestibulum sollicitudin consequat leo, eget pulvinar diam rutrum in. Suspendisse vitae ultricies augue. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nunc nulla justo, vestibulum sit amet dapibus non, efficitur vel nisi. Nullam sit amet turpis interdum eros placerat tristique at sit amet leo. Curabitur tristique pulvinar nulla. Aliquam consequat, urna et iaculis malesuada, sapien justo placerat leo, ut pellentesque libero ligula dignissim mauris. Sed mi lorem, dignissim nec rhoncus non, imperdiet ut nisl. Praesent vitae ornare lectus, in rhoncus ligula.

                Sed consectetur massa in ligula tristique, vitae lobortis lectus egestas. Donec nec sem vel nunc ornare iaculis ut ac leo. Vivamus imperdiet at eros a vestibulum. Donec mauris velit, mollis eu malesuada ut, pulvinar id ligula. Curabitur in turpis turpis. Phasellus lacinia sollicitudin risus, sit amet luctus nisl scelerisque at. Mauris posuere consequat risus iaculis accumsan. Vivamus bibendum elit non elit pharetra iaculis. Sed quis porttitor nisl, a accumsan ex. Integer commodo metus mauris, sit amet rutrum mi mattis a. Sed aliquam nisi euismod, dignissim dolor eu, vestibulum mi.

                Curabitur tempor eros sed vulputate iaculis. Vivamus vestibulum neque dignissim vehicula interdum. Nulla faucibus suscipit magna eget consequat. Nunc posuere enim tincidunt malesuada consectetur. Phasellus at sem pulvinar, fermentum enim ac, maximus purus. Quisque vestibulum feugiat neque ac elementum. Vivamus hendrerit sodales nunc, ac fermentum ligula pellentesque vel. Fusce tellus ipsum, euismod nec tristique vitae, interdum nec mi. Sed risus lorem, varius non ultrices a, egestas a ante. Interdum et malesuada fames ac ante ipsum primis in faucibus. Sed quis mollis massa. Nunc dui neque, tempus sagittis rutrum quis, fringilla sed mauris. Quisque et ullamcorper nunc.

                Fusce vestibulum, est at laoreet congue, sem ex mollis diam, vel sodales nunc sem nec ex. Donec gravida egestas urna, in pellentesque mauris consectetur ac. Sed id dui rhoncus, mollis orci sed, sollicitudin purus. Maecenas cursus lacus ut magna consectetur, id maximus leo hendrerit. Donec blandit sodales odio, vel egestas metus rhoncus quis. Vivamus mollis ligula sit amet maximus facilisis. Praesent diam velit, rhoncus a egestas vitae, sagittis eget erat. Duis quis ultrices massa.

                Nam commodo porttitor arcu, quis malesuada augue sollicitudin ac. Quisque feugiat sit amet lectus eget molestie. In quis auctor sapien. Pellentesque et magna et libero facilisis gravida. Praesent ultrices non velit et eleifend. Morbi in massa in elit dignissim facilisis non eu arcu. Donec tincidunt, eros nec gravida dapibus, odio massa sagittis odio, luctus semper quam diam non velit. Maecenas finibus nisi quis auctor laoreet. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Proin eget pellentesque libero, ut pretium enim. Vestibulum porta, nulla et faucibus blandit, elit lectus egestas urna, in molestie justo magna et lacus. Aliquam eget dictum velit, nec consequat neque. Aenean aliquet leo non placerat pulvinar. Suspendisse volutpat nisi at urna porttitor ullamcorper. Duis eu pretium magna. Donec quis orci sit amet nisi eleifend congue.
            </p>
        </div>
    </div>
  )
}

export default ListingDetail