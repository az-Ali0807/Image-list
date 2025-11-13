const ImageModel = require('../model/images.mdl');

exports.getImage = async (req, res) => {
  // ImageModel
  // .find()
  // .then(data => {
  //   console.log(data)
  //   return res.json({ data: data, msg: success });
  // })
  // .catch(err => {
  //   return res.json({ err: err });
  // });
  try {
    const data = await ImageModel.find();
    if(data) res.status(200).json(data);
  } catch (err) {
    console.log(err);
  }

}

exports.addImage = async (req, res) => {
  try {
    const { name } = req.body || " ";
    const { filename } = req.file;

    const newImage = new ImageModel({
      filename: filename,
      name: name
    });

    await newImage.save();

    res.status(200).json({
      message: '✅ Upload successful',
      file: req.file.filename,
      userData: req.body.name,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '❌ Upload failed', error: err.message });
  }
}