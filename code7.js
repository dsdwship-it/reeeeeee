gdjs._354Code = {};
gdjs._354Code.localVariables = [];
gdjs._354Code.idToCallbackMap = new Map();
gdjs._354Code.GDbackgroundObjects1= [];
gdjs._354Code.GDbackgroundObjects2= [];
gdjs._354Code.GDcheeseObjects1= [];
gdjs._354Code.GDcheeseObjects2= [];
gdjs._354Code.GDpinutsObjects1= [];
gdjs._354Code.GDpinutsObjects2= [];
gdjs._354Code.GDvegetableObjects1= [];
gdjs._354Code.GDvegetableObjects2= [];
gdjs._354Code.GDhamsterObjects1= [];
gdjs._354Code.GDhamsterObjects2= [];
gdjs._354Code.GDnextObjects1= [];
gdjs._354Code.GDnextObjects2= [];
gdjs._354Code.GDtalkObjects1= [];
gdjs._354Code.GDtalkObjects2= [];


gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._354Code.GDhamsterObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDcheeseObjects1Objects = Hashtable.newFrom({"cheese": gdjs._354Code.GDcheeseObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._354Code.GDhamsterObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDpinutsObjects1Objects = Hashtable.newFrom({"pinuts": gdjs._354Code.GDpinutsObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._354Code.GDhamsterObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDvegetableObjects1Objects = Hashtable.newFrom({"vegetable": gdjs._354Code.GDvegetableObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDnextObjects1Objects = Hashtable.newFrom({"next": gdjs._354Code.GDnextObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._354Code.GDhamsterObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDcheeseObjects1Objects = Hashtable.newFrom({"cheese": gdjs._354Code.GDcheeseObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._354Code.GDhamsterObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDpinutsObjects1Objects = Hashtable.newFrom({"pinuts": gdjs._354Code.GDpinutsObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects = Hashtable.newFrom({"hamster": gdjs._354Code.GDhamsterObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDvegetableObjects1Objects = Hashtable.newFrom({"vegetable": gdjs._354Code.GDvegetableObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDcheeseObjects1Objects = Hashtable.newFrom({"cheese": gdjs._354Code.GDcheeseObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDpinutsObjects1Objects = Hashtable.newFrom({"pinuts": gdjs._354Code.GDpinutsObjects1});
gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDvegetableObjects1Objects = Hashtable.newFrom({"vegetable": gdjs._354Code.GDvegetableObjects1});
gdjs._354Code.eventsList0 = function(runtimeScene) {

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
gdjs.copyArray(runtimeScene.getObjects("next"), gdjs._354Code.GDnextObjects1);
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._354Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._354Code.GDnextObjects1.length ;i < len;++i) {
    gdjs._354Code.GDnextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs._354Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._354Code.GDtalkObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer5");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._354Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._354Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._354Code.GDtalkObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer5") > 3;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk"), gdjs._354Code.GDtalkObjects1);
{for(var i = 0, len = gdjs._354Code.GDtalkObjects1.length ;i < len;++i) {
    gdjs._354Code.GDtalkObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cheese"), gdjs._354Code.GDcheeseObjects1);
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDcheeseObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20041692);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
gdjs.copyArray(runtimeScene.getObjects("pinuts"), gdjs._354Code.GDpinutsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDpinutsObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20042876);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
gdjs.copyArray(runtimeScene.getObjects("vegetable"), gdjs._354Code.GDvegetableObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDvegetableObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20043708);
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).add(1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() == 10);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("next"), gdjs._354Code.GDnextObjects1);
{for(var i = 0, len = gdjs._354Code.GDnextObjects1.length ;i < len;++i) {
    gdjs._354Code.GDnextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("next"), gdjs._354Code.GDnextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDnextObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "#5", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].addForce(400, 0, 0);
}
}
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("오른쪽");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].addForce(-(400), 0, 0);
}
}
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("왼쪽");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].addForce(0, -(400), 0);
}
}
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("뒷모습");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].addForce(0, 400, 0);
}
}
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("앞모습");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("멈췄을때");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("멈췄을때");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("멈췄을때");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Up");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
{for(var i = 0, len = gdjs._354Code.GDhamsterObjects1.length ;i < len;++i) {
    gdjs._354Code.GDhamsterObjects1[i].getBehavior("Animation").setAnimationName("멈췄을때");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("cheese"), gdjs._354Code.GDcheeseObjects1);
gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDcheeseObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._354Code.GDcheeseObjects1 */
{for(var i = 0, len = gdjs._354Code.GDcheeseObjects1.length ;i < len;++i) {
    gdjs._354Code.GDcheeseObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
gdjs.copyArray(runtimeScene.getObjects("pinuts"), gdjs._354Code.GDpinutsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDpinutsObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._354Code.GDpinutsObjects1 */
{for(var i = 0, len = gdjs._354Code.GDpinutsObjects1.length ;i < len;++i) {
    gdjs._354Code.GDpinutsObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_피넛");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("hamster"), gdjs._354Code.GDhamsterObjects1);
gdjs.copyArray(runtimeScene.getObjects("vegetable"), gdjs._354Code.GDvegetableObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDhamsterObjects1Objects, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDvegetableObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs._354Code.GDvegetableObjects1 */
{for(var i = 0, len = gdjs._354Code.GDvegetableObjects1.length ;i < len;++i) {
    gdjs._354Code.GDvegetableObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_야채2");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "respawn_치즈") > 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20058484);
}
}
if (isConditionTrue_0) {
gdjs._354Code.GDcheeseObjects1.length = 0;

{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDcheeseObjects1Objects, gdjs.randomInRange(50, 650), gdjs.randomInRange(200, 1000), "UI");
}
{for(var i = 0, len = gdjs._354Code.GDcheeseObjects1.length ;i < len;++i) {
    gdjs._354Code.GDcheeseObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "respawn_피넛") > 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20061052);
}
}
if (isConditionTrue_0) {
gdjs._354Code.GDpinutsObjects1.length = 0;

{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDpinutsObjects1Objects, gdjs.randomInRange(50, 600), gdjs.randomInRange(200, 1000), "UI");
}
{for(var i = 0, len = gdjs._354Code.GDpinutsObjects1.length ;i < len;++i) {
    gdjs._354Code.GDpinutsObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "respawn_야채2") > 3;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20063620);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("vegetable"), gdjs._354Code.GDvegetableObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "respawn_치즈");
}
{for(var i = 0, len = gdjs._354Code.GDvegetableObjects1.length ;i < len;++i) {
    gdjs._354Code.GDvegetableObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs._354Code.mapOfGDgdjs_9546_9595354Code_9546GDvegetableObjects1Objects, gdjs.randomInRange(50, 600), gdjs.randomInRange(200, 600), "UI");
}
{for(var i = 0, len = gdjs._354Code.GDvegetableObjects1.length ;i < len;++i) {
    gdjs._354Code.GDvegetableObjects1[i].getBehavior("Scale").setScale(0.19);
}
}
}

}


};

gdjs._354Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._354Code.GDbackgroundObjects1.length = 0;
gdjs._354Code.GDbackgroundObjects2.length = 0;
gdjs._354Code.GDcheeseObjects1.length = 0;
gdjs._354Code.GDcheeseObjects2.length = 0;
gdjs._354Code.GDpinutsObjects1.length = 0;
gdjs._354Code.GDpinutsObjects2.length = 0;
gdjs._354Code.GDvegetableObjects1.length = 0;
gdjs._354Code.GDvegetableObjects2.length = 0;
gdjs._354Code.GDhamsterObjects1.length = 0;
gdjs._354Code.GDhamsterObjects2.length = 0;
gdjs._354Code.GDnextObjects1.length = 0;
gdjs._354Code.GDnextObjects2.length = 0;
gdjs._354Code.GDtalkObjects1.length = 0;
gdjs._354Code.GDtalkObjects2.length = 0;

gdjs._354Code.eventsList0(runtimeScene);
gdjs._354Code.GDbackgroundObjects1.length = 0;
gdjs._354Code.GDbackgroundObjects2.length = 0;
gdjs._354Code.GDcheeseObjects1.length = 0;
gdjs._354Code.GDcheeseObjects2.length = 0;
gdjs._354Code.GDpinutsObjects1.length = 0;
gdjs._354Code.GDpinutsObjects2.length = 0;
gdjs._354Code.GDvegetableObjects1.length = 0;
gdjs._354Code.GDvegetableObjects2.length = 0;
gdjs._354Code.GDhamsterObjects1.length = 0;
gdjs._354Code.GDhamsterObjects2.length = 0;
gdjs._354Code.GDnextObjects1.length = 0;
gdjs._354Code.GDnextObjects2.length = 0;
gdjs._354Code.GDtalkObjects1.length = 0;
gdjs._354Code.GDtalkObjects2.length = 0;


return;

}

gdjs['_354Code'] = gdjs._354Code;
