gdjs._352Code = {};
gdjs._352Code.localVariables = [];
gdjs._352Code.idToCallbackMap = new Map();
gdjs._352Code.GDbadackObjects1= [];
gdjs._352Code.GDbadackObjects2= [];
gdjs._352Code.GDmungiObjects1= [];
gdjs._352Code.GDmungiObjects2= [];
gdjs._352Code.GDhamsterObjects1= [];
gdjs._352Code.GDhamsterObjects2= [];
gdjs._352Code.GDchesseObjects1= [];
gdjs._352Code.GDchesseObjects2= [];
gdjs._352Code.GDtalkObjects1= [];
gdjs._352Code.GDtalkObjects2= [];


gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._352Code.GDhamsterObjects1});
gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDchesseObjects1Objects = Hashtable.newFrom({"chesse": gdjs._352Code.GDchesseObjects1});
gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._352Code.GDhamsterObjects1});
gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDmungiObjects1Objects = Hashtable.newFrom({"mungi": gdjs._352Code.GDmungiObjects1});
gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._352Code.GDhamsterObjects1});
gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDchesseObjects1Objects = Hashtable.newFrom({"chesse": gdjs._352Code.GDchesseObjects1});
gdjs._352Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Whisker Wonderland.mp3", false, 30, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._352Code.GDtalkObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber((( gdjs._352Code.GDhamsterObjects1.length === 0 ) ? 0 :gdjs._352Code.GDhamsterObjects1[0].getPointX("")));
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber((( gdjs._352Code.GDhamsterObjects1.length === 0 ) ? 0 :gdjs._352Code.GDhamsterObjects1[0].getPointY("")));
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer5");
}
{for(var i = 0, len = gdjs._352Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._352Code.GDtalkObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._352Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._352Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._352Code.GDtalkObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 4;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._352Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._352Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._352Code.GDtalkObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("chesse"), gdjs._352Code.GDchesseObjects1);
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamsterObjects1Objects, gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDchesseObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].addForce(400, 0, 0);
}
}
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("오른쪽");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].addForce(-(400), 0, 0);
}
}
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("왼쪽");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].addForce(0, -(400), 0);
}
}
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("뒷모습");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].addForce(0, 400, 0);
}
}
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("앞모습");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("멈췄을때");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("멈췄을때");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("멈췄을때");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("멈췄을때");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);
gdjs.copyArray(runtimeScene.getObjects("mungi"), gdjs._352Code.GDmungiObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamsterObjects1Objects, gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDmungiObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._352Code.GDhamsterObjects1 */
{for(var i = 0, len = gdjs._352Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._352Code.GDhamsterObjects1[i].setPosition(52,840);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("chesse"), gdjs._352Code.GDchesseObjects1);
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._352Code.GDhamsterObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDhamsterObjects1Objects, gdjs._352Code.mapOfGDgdjs_9546_9595352Code_9546GDchesseObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#3", false);
}
}

}


};

gdjs._352Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._352Code.GDbadackObjects1.length = 0;
gdjs._352Code.GDbadackObjects2.length = 0;
gdjs._352Code.GDmungiObjects1.length = 0;
gdjs._352Code.GDmungiObjects2.length = 0;
gdjs._352Code.GDhamsterObjects1.length = 0;
gdjs._352Code.GDhamsterObjects2.length = 0;
gdjs._352Code.GDchesseObjects1.length = 0;
gdjs._352Code.GDchesseObjects2.length = 0;
gdjs._352Code.GDtalkObjects1.length = 0;
gdjs._352Code.GDtalkObjects2.length = 0;

gdjs._352Code.eventsList0(runtimeScene);
gdjs._352Code.GDbadackObjects1.length = 0;
gdjs._352Code.GDbadackObjects2.length = 0;
gdjs._352Code.GDmungiObjects1.length = 0;
gdjs._352Code.GDmungiObjects2.length = 0;
gdjs._352Code.GDhamsterObjects1.length = 0;
gdjs._352Code.GDhamsterObjects2.length = 0;
gdjs._352Code.GDchesseObjects1.length = 0;
gdjs._352Code.GDchesseObjects2.length = 0;
gdjs._352Code.GDtalkObjects1.length = 0;
gdjs._352Code.GDtalkObjects2.length = 0;


return;

}

gdjs['_352Code'] = gdjs._352Code;
