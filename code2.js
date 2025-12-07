gdjs._45824_49324_52824_45716_32_54868_47732_49549Code = {};
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.localVariables = [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.idToCallbackMap = new Map();
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbeeeeObjects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbeeeeObjects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects2= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk7Objects1= [];
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk7Objects2= [];


gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.mapOfGDgdjs_9546_959545824_959549324_959552824_959545716_959532_959554868_959547732_959549549Code_9546GDbuttonObjects1Objects = Hashtable.newFrom({"button": gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1});
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "Final Goodbye.mp3", false, 70, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer2");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 4;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk2"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer3");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 9;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk3"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer4");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 11;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 14;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk4"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("sad_hamster"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer5");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sad_hamster"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sad_hamster"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("sad2_hamster"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer6");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sad2_hamster"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 21;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("sad2_hamster"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk5"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer7");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 16;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk5"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 19;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk5"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("suprise"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer8");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 21;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("suprise"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("talk6"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer9");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 21;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk6"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 24;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("talk6"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "phototimer10");
}
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "phototimer2") > 24;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("button"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1);
{for(var i = 0, len = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1.length ;i < len;++i) {
    gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("button"), gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.mapOfGDgdjs_9546_959545824_959549324_959552824_959545716_959532_959554868_959547732_959549549Code_9546GDbuttonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "구멍속", true);
}
}

}


};

gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbeeeeObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbeeeeObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk7Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk7Objects2.length = 0;

gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.eventsList0(runtimeScene);
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbeeeeObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbeeeeObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk2Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk3Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk4Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad_9595hamsterObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsad2_9595hamsterObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk5Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDsupriseObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk6Objects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDbuttonObjects2.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk7Objects1.length = 0;
gdjs._45824_49324_52824_45716_32_54868_47732_49549Code.GDtalk7Objects2.length = 0;


return;

}

gdjs['_45824_49324_52824_45716_32_54868_47732_49549Code'] = gdjs._45824_49324_52824_45716_32_54868_47732_49549Code;
