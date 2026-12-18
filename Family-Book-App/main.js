var images = ["placeholder-1.svg", "placeholder-2.svg", "placeholder-3.svg", "placeholder-4.svg", "placeholder-5.svg", "placeholder-6.svg"];
var names = ["Grandparent", "Father", "Brother", "Sister", "Mother", "Family"];
var i = 0;
function update()
{
    i++;
    var numbers_of_family_member_in_array = 5
    if(i > numbers_of_family_member_in_array)
      {
          i = 0;
      }
    var updatedImage = images[i];
    var updatedName = names[i] ;             
    document.getElementById("family_member_image").src = updatedImage;
    document.getElementById("family_member_name").innerHTML = updatedName;
}