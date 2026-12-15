#include <bits/stdc++.h>
using namespace std;

int main() {
    int width, height;
    char c;
    while(true){
        cin >> width >> height >> c;
        cout << width * height << "\n";
        if(c == 'C') break;
    }
    return 0;
}